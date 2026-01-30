
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storage';
import { User, Workout, StepLog } from '../types';

const Tracker: React.FC<{ user: User }> = ({ user }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [steps, setSteps] = useState<StepLog[]>([]);
  
  const [type, setType] = useState('Running');
  const [duration, setDuration] = useState(30);
  const [calories, setCalories] = useState(200);
  const [dailySteps, setDailySteps] = useState(5000);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const w = await storageService.getWorkouts(user.id);
      const s = await storageService.getSteps(user.id);
      setWorkouts(w);
      setSteps(s);
    };
    fetchData();
  }, [user.id]);

  const handleAddWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const newW = await storageService.addWorkout({
      userId: user.id,
      type,
      duration,
      caloriesBurned: calories,
      date: new Date().toISOString()
    });
    setWorkouts([...workouts, newW]);
    setIsSubmitting(false);
  };

  const handleUpdateSteps = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const newS = await storageService.addSteps({
      userId: user.id,
      steps: dailySteps,
      date: new Date().toISOString()
    });
    setSteps([...steps, newS]);
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">Fitness Tracker</h1>
        <p className="text-slate-500">Log your progress and stay accountable.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Workout Log Form */}
        <div className="glass p-8 rounded-3xl soft-shadow">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-lg">🏋️</span>
            Log Workout
          </h2>
          <form onSubmit={handleAddWorkout} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Exercise Type</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              >
                <option>Running</option>
                <option>Weightlifting</option>
                <option>Cycling</option>
                <option>Swimming</option>
                <option>Yoga</option>
                <option>HIIT</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Duration (min)</label>
                <input 
                  type="number" 
                  value={duration} 
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Calories Burned</label>
                <input 
                  type="number" 
                  value={calories} 
                  onChange={(e) => setCalories(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
            </div>
            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 disabled:opacity-50 transition-all"
            >
              {isSubmitting ? 'Logging...' : 'Save Workout'}
            </button>
          </form>
        </div>

        {/* Steps Log Form */}
        <div className="glass p-8 rounded-3xl soft-shadow">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center text-lg">👣</span>
            Daily Steps
          </h2>
          <form onSubmit={handleUpdateSteps} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Total Steps for Today</label>
              <input 
                type="number" 
                value={dailySteps} 
                onChange={(e) => setDailySteps(parseInt(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all"
              />
            </div>
            <p className="text-xs text-slate-400">Current Goal: {user.targetSteps.toLocaleString()} steps</p>
            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-yellow-500 text-white rounded-2xl font-bold hover:bg-yellow-600 disabled:opacity-50 transition-all"
            >
              Update Steps
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <h3 className="font-bold mb-4">Activity History</h3>
            <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
              {workouts.slice().reverse().map(w => (
                <div key={w.id} className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center text-sm">
                  <span className="font-medium">{w.type}</span>
                  <span className="text-slate-500">{w.duration}m • {w.caloriesBurned}cal</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracker;
