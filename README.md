# 🥗 Nutri-Desi: AI Health Assistant for Indians 🇮🇳

> **"Can my diabetic dad eat this Samosa?"** > **"What should I eat for dinner if I have PCOS?"**

These are the questions **Nutri-Desi** solves. It is a full-stack AI application designed specifically for the Indian palate, helping users make smarter food choices based on their specific health conditions.

---

## 💡 Why I Built This
Managing diet with conditions like **Diabetes, Hypertension, or PCOS** is hard—especially in India where our food is rich, complex, and often not labeled with calorie counts.

I wanted to build a tool that doesn't just say "Don't eat that," but explains **why** and suggests **better alternatives**. Using the power of **Google's Gemini 2.5 Flash AI**, Nutri-Desi understands "Jalebi," "Poha," and "Dal Makhani" just as well as it understands salads.

## 🚀 Key Features

* **🔍 AI Food Analysis:** Upload a photo or type the name of any Indian dish. The AI analyzes ingredients, cooking methods, and calories.
* **🩺 Multi-Condition Support:** Select multiple conditions (e.g., *Diabetes + High BP*). The verdict changes based on your unique health profile.
* **🥗 Personalized Diet Plans:** One click to generate a full-day meal plan (Breakfast to Dinner) tailored to your selected health issues.
* **🚦 Clear Verdicts:** Get an instant **Safe**, **Moderate**, or **Avoid** result with a human-readable explanation.
* **📱 Modern UI:** Built with Tailwind CSS for a clean, professional, and mobile-friendly interface.

---

## 🛠️ Tech Stack

**Frontend:**
* ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) **React.js (Vite)**
* ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) **Tailwind CSS**

**Backend:**
* ![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white) **Node.js & Express.js**
* ![Google Gemini](https://img.shields.io/badge/Google%20Gemini%20AI-8E75B2?style=for-the-badge&logo=google&logoColor=white) **Google Generative AI (Gemini 2.5 Flash)**
* **Multer** (Image Processing)

---

## 📸 Screenshots

| Home Screen | AI Analysis (Jalebi Test) |
|:---:|:---:|
| <img width="400" alt="Image" src="https://github.com/user-attachments/assets/8717031c-156b-4a37-9d9a-7d155f730de5" />| <img width="400" alt="Image" src="https://github.com/user-attachments/assets/91ea7c94-1ecd-4a78-bbf1-c9f98c9a5de3" /> |

| Diet Plan Generator |
|:---:|
|<img width="400" alt="Image" src="https://github.com/user-attachments/assets/6fbaf131-da42-4daa-b1c4-b6f32b6ad376" /> | 

---

## 💻 How to Run Locally

Want to try it out? Follow these steps:

### 1. Clone the Repository
```bash
git clone [https://github.com/Ziya0066/Nutri-Desi-AI-Dietician.git](https://github.com/Ziya0066/Nutri-Desi-AI-Dietician.git)
cd Nutri-Desi-AI-Dietician
```
### 2. Setup Backend
Open a terminal in the main folder and run:

```bash

cd backend
npm install
```
Create a .env file in the backend folder and add your API key:
```bash
GEMINI_API_KEY=your_actual_api_key_here
PORT=5000
```

Start the Server:

```bash

node server.js
```
(You should see "Server running on port 5000")

### 3. Setup Frontend
Open a new terminal (keep the backend running) and run:

```bash
cd frontend
npm install
npm run dev
```
Launch the App: Open your browser and visit: http://localhost:5173

### 🔮 Future Improvements
I am constantly working to improve Nutri-Desi. Here is what's next:

• User Authentication: Save your health profile and history.

• Regional Languages: Support for Hindi, Gujarati, and Tamil.

• History Tab: Track what you ate over the week.

### 🤝 Connect with Me
I am a passionate MERN Stack developer always looking to solve real-world problems with code.

GitHub: https://github.com/Ziya0066

LinkedIn: www.linkedin.com/in/anousheh-hussain

Email: anousheh.hussain@gamil.com

Made with ❤️ and code in India.
