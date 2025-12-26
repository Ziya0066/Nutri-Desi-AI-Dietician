import { useState, useRef } from 'react';
import axios from 'axios';
import './index.css';

const conditionsList = [
  "Diabetes (Type 2)", "Hypertension (High BP)", "PCOS/PCOD", 
  "Thyroid (Hypo/Hyper)", "High Cholesterol", "Uric Acid (Gout)", 
  "Acid Reflux (GERD)", "Lactose Intolerance", "Gluten Sensitivity", 
  "Kidney Disease", "Heart Disease", "Anemia"
];

function App() {
  const [food, setFood] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [result, setResult] = useState(null);
  const [dietPlan, setDietPlan] = useState(null);
  
  // ✅ THE FIX: We use a string ('check' or 'diet') instead of true/false
  const [loadingAction, setLoadingAction] = useState(null); 
  
  const fileInputRef = useRef(null);

  const toggleCondition = (condition) => {
    if (selectedConditions.includes(condition)) {
      setSelectedConditions(selectedConditions.filter(c => c !== condition));
    } else {
      setSelectedConditions([...selectedConditions, condition]);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // --- CHECK FOOD ---
  const checkFood = async () => {
    if ((!food && !image) || selectedConditions.length === 0) 
      return alert("Please select conditions and enter a food/image.");
    
    setLoadingAction('check'); // <--- Set to 'check'
    setResult(null);
    setDietPlan(null);

    try {
      const formData = new FormData();
      formData.append('conditions', selectedConditions.join(", "));
      if (food) formData.append('food', food);
      if (image) formData.append('image', image);

      const response = await axios.post('http://localhost:5000/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error connecting to server");
    }
    setLoadingAction(null); // <--- Reset to null
  };

  // --- GENERATE DIET ---
  const generateDietPlan = async () => {
    if (selectedConditions.length === 0) return alert("Please select health conditions first.");
    
    setLoadingAction('diet'); // <--- Set to 'diet'
    setResult(null);
    setDietPlan(null);

    try {
      const response = await axios.post('http://localhost:5000/api/diet-plan', {
        conditions: selectedConditions.join(", ")
      });
      setDietPlan(response.data);
    } catch (error) {
      console.error(error);
      alert("Error generating diet plan");
    }
    setLoadingAction(null); // <--- Reset to null
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 p-6 flex flex-col items-center">
      
     
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-green-700 mb-2">🥗Nutri-Desi</h1>
        <p className="text-gray-500">Your AI Health & Diet Assistant</p>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* DROPDOWN */}
        <div className="p-6 border-b border-gray-100">
          <label className="block text-sm font-bold text-gray-700 mb-2">Step 1: Select Health Conditions</label>
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full p-3 bg-gray-100 rounded-xl text-left flex justify-between items-center hover:bg-gray-200 transition"
            >
              <span className="text-gray-600">
                {selectedConditions.length > 0 ? `${selectedConditions.length} conditions selected` : "Select conditions..."}
              </span>
              <span>▾</span>
            </button>
            {isDropdownOpen && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto p-2">
                {conditionsList.map(cond => (
                  <div key={cond} onClick={() => toggleCondition(cond)} className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 mb-1 ${selectedConditions.includes(cond) ? 'bg-green-50 text-green-700' : 'hover:bg-gray-50'}`}>
                    <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${selectedConditions.includes(cond) ? 'border-green-600 bg-green-600' : 'border-gray-300'}`}>
                      {selectedConditions.includes(cond) && <span className="text-white text-xs">✓</span>}
                    </div>
                    {cond}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedConditions.map(cond => (
              <span key={cond} className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full flex items-center gap-2">
                {cond} <button onClick={() => toggleCondition(cond)} className="hover:text-red-500">×</button>
              </span>
            ))}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="p-6 bg-gray-50">
          <label className="block text-sm font-bold text-gray-700 mb-2">Step 2: What do you want to do?</label>
          <div className="flex gap-4 flex-wrap">
            
            {/* CHECK CARD */}
            <div className="flex-1 min-w-[300px] bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-3">🔍 Check Food Safety</h3>
              {preview && (
                <div className="relative h-32 mb-3 bg-gray-100 rounded-lg overflow-hidden">
                  <img src={preview} className="w-full h-full object-cover"/>
                  <button onClick={() => {setImage(null); setPreview(null)}} className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 text-xs">✕</button>
                </div>
              )}
              <div className="flex gap-2">
                <button onClick={() => fileInputRef.current.click()} className="p-3 bg-gray-100 rounded-lg text-xl hover:bg-gray-200">📷</button>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                <input type="text" placeholder="Type food..." className="flex-1 p-3 border rounded-lg outline-none focus:border-green-500" value={food} onChange={(e) => setFood(e.target.value)} />
              </div>
              
              <button 
                onClick={checkFood} 
                disabled={!!loadingAction} 
                className="w-full mt-3 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50"
              >
               
                {loadingAction === 'check' ? "Scanning..." : "Check Safety"}
              </button>
            </div>

            {/* DIET CARD */}
            <div className="flex-1 min-w-[200px] bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col justify-center items-center text-center">
              <h3 className="font-bold text-blue-900 mb-2">📅 Need a Plan?</h3>
              <p className="text-xs text-blue-600 mb-4">Get a personalized 1-day meal plan.</p>
              
              <button 
                onClick={generateDietPlan}
                disabled={!!loadingAction} 
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 w-full"
              >
   
                {loadingAction === 'diet' ? "Generating..." : "Get Diet Plan"}
              </button>
            </div>
          </div>
        </div>

        {/* RESULTS */}
        {result && (
          <div className={`p-6 border-t-4 ${result.verdict === "Safe" ? "border-green-500 bg-green-50" : result.verdict === "Avoid" ? "border-red-500 bg-red-50" : "border-yellow-500 bg-yellow-50"}`}>
            <h2 className="text-2xl font-bold mb-1">{result.verdict}</h2>
            <p className="text-gray-700 mb-4">{result.reason}</p>
            <div className="flex gap-4 text-sm font-bold text-gray-600">
              <span>🔥 {result.calories} kcal</span>
              {result.alternative && <span>💡 Try: {result.alternative}</span>}
            </div>
          </div>
        )}
        {dietPlan && (
          <div className="p-6 bg-white border-t-4 border-blue-500 animate-fade-in-up">
            <h2 className="text-xl font-bold text-blue-900 mb-4">{dietPlan.title}</h2>
            <div className="space-y-3">
              {dietPlan.meals.map((meal, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div>
                    <span className="text-xs font-bold text-blue-500 uppercase">{meal.time}</span>
                    <p className="font-semibold text-gray-800">{meal.food}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-500">{meal.calories} kcal</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
              <strong>💡 Health Tip:</strong> {dietPlan.tip}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;