
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storage';
import { User, BMILog } from '../types';

const BMICalculator: React.FC<{ user: User }> = ({ user }) => {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');
  const [logs, setLogs] = useState<BMILog[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadLogs = async () => {
      const b = await storageService.getBMILogs(user.id);
      setLogs(b);
    };
    loadLogs();
  }, [user.id]);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);
    setBmi(result);

    if (result < 18.5) setCategory('Underweight');
    else if (result < 25) setCategory('Healthy');
    else if (result < 30) setCategory('Overweight');
    else setCategory('Obese');
  };

  const saveLog = async () => {
    if (!bmi) return;
    setIsSaving(true);
    const newLog = await storageService.addBMILog({
      userId: user.id,
      weight,
      height,
      bmi,
      category: category as any,
      date: new Date().toISOString()
    });
    setLogs([...logs, newLog]);
    setIsSaving(false);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Healthy': return 'text-green-600 bg-green-50';
      case 'Underweight': 
      case 'Overweight': return 'text-yellow-600 bg-yellow-50';
      case 'Obese': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-slate-900">BMI Calculator</h1>
        <p className="text-slate-500 max-w-lg mx-auto">Body Mass Index (BMI) is a simple way to assess if your weight is in a healthy range for your height.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="glass p-8 rounded-3xl soft-shadow">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Weight (kg)</label>
                <span className="text-sm font-bold text-orange-600">{weight} kg</span>
              </div>
              <input 
                type="range" min="30" max="200" value={weight} 
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Height (cm)</label>
                <span className="text-sm font-bold text-orange-600">{height} cm</span>
              </div>
              <input 
                type="range" min="100" max="250" value={height} 
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
            
            <div className="pt-4 flex gap-4">
              <button 
                onClick={calculateBMI}
                className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                Calculate
              </button>
              {bmi && (
                <button 
                  onClick={saveLog}
                  disabled={isSaving}
                  className="px-6 py-4 border border-slate-200 rounded-2xl hover:bg-slate-50 disabled:opacity-50"
                >
                  {isSaving ? '...' : 'Save'}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {bmi ? (
            <div className={`p-8 rounded-3xl soft-shadow transition-all text-center flex-1 flex flex-col justify-center border-2 ${category === 'Healthy' ? 'border-green-100' : 'border-slate-100'}`}>
              <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Your Result</p>
              <h2 className="text-7xl font-extrabold text-slate-900 mb-4">{bmi.toFixed(1)}</h2>
              <span className={`inline-block mx-auto px-6 py-2 rounded-full font-bold ${getCategoryColor(category)}`}>
                {category}
              </span>
              <p className="mt-8 text-sm text-slate-500 italic">
                {category === 'Healthy' 
                  ? "Great job! Your weight is in the ideal range. Keep up the healthy lifestyle." 
                  : "Consider consulting a nutritionist to discuss balanced meal plans and fitness goals."}
              </p>
            </div>
          ) : (
            <div className="flex-1 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center p-8 text-center">
              <p className="text-slate-400">Enter your details and click calculate to see your BMI result.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-xl font-bold mb-6">Recent Records</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {logs.slice(-4).reverse().map(log => (
            <div key={log.id} className="glass p-5 rounded-2xl border border-slate-100">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-xs text-slate-400">{new Date(log.date).toLocaleDateString()}</span>
                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getCategoryColor(log.category)}`}>{log.category}</span>
               </div>
               <p className="text-lg font-bold">{log.bmi.toFixed(1)} BMI</p>
               <p className="text-xs text-slate-500">{log.weight}kg • {log.height}cm</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;
