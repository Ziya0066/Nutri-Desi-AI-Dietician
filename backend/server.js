require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const upload = multer({ storage: multer.memoryStorage() });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// --- ROUTE 1: FOOD ANALYZER (Existing) ---
app.post('/api/analyze', (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err) return res.status(400).json({ error: err.message });
        next();
    });
}, async (req, res) => {
    try {
        const foodText = req.body.food || ""; 
        const conditions = req.body.conditions || "General Health";
        
        console.log(`Analyzing: ${foodText} for ${conditions}`);

        const promptParts = [
            `You are an expert Indian Dietician. Analyze this food for a patient with: ${conditions}.
             Output strictly JSON: { "verdict": "Safe/Moderate/Avoid", "reason": "short reason", "calories": 0, "alternative": "better Indian option" }`
        ];

        if (req.file) {
            promptParts.push({
                inlineData: {
                    data: req.file.buffer.toString("base64"),
                    mimeType: req.file.mimetype,
                },
            });
        }
        if (foodText) promptParts.push(foodText);

        const result = await model.generateContent(promptParts);
        const responseText = result.response.text();
        const cleanJson = responseText.replace(/```json|```/g, '');
        
        res.json(JSON.parse(cleanJson));

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ error: "Failed to analyze food" });
    }
});

// --- ROUTE 2: DIET PLAN GENERATOR (New!) ---
app.post('/api/diet-plan', async (req, res) => {
    try {
        const { conditions } = req.body;
        console.log(`Generating Plan for: ${conditions}`);

        const prompt = `
            Create a 1-day personalized Indian meal plan for a person with these conditions: ${conditions}.
            Include Breakfast, Lunch, Evening Snack, and Dinner.
            Output strictly JSON: 
            {
                "title": "Diet Plan for [Conditions]",
                "meals": [
                    { "time": "Breakfast", "food": "Name of dish", "calories": 300 },
                    { "time": "Lunch", "food": "Name of dish", "calories": 500 },
                    { "time": "Snack", "food": "Name of dish", "calories": 150 },
                    { "time": "Dinner", "food": "Name of dish", "calories": 400 }
                ],
                "tip": "One generic health tip for these conditions."
            }
        `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        const cleanJson = responseText.replace(/```json|```/g, '');
        
        res.json(JSON.parse(cleanJson));

    } catch (error) {
        console.error("Diet Plan Error:", error);
        res.status(500).json({ error: "Failed to generate plan" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));