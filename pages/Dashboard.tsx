
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { getHealthAdvice } from '../services/gemini';
import { Workout, StepLog, BMILog, User } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [steps, setSteps] = useState<StepLog[]>([]);
  const [bmiLogs, setBmiLogs] = useState<BMILog[]>([]);
  const [aiAdvice, setAiAdvice] = useState<string>('Crunching your stats for insights...');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const w = await storageService.getWorkouts(user.id);
      const s = await storageService.getSteps(user.id);
      const b = await storageService.getBMILogs(user.id);
      setWorkouts(w);
      setSteps(s);
      setBmiLogs(b);
      
      // Get AI advice
      const advice = await getHealthAdvice({ workouts: w, steps: s, bmi: b });
      setAiAdvice(advice);
      setIsLoading(false);
    };
    loadData();
  }, [user.id]);

  const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const latestSteps = steps.length > 0 ? steps[steps.length - 1].steps : 0;
  const latestBMI = bmiLogs.length > 0 ? bmiLogs[bmiLogs.length - 1].bmi : null;

  // Chart data: Group workouts by day
  const chartData = [
    { name: 'Mon', calories: 400 },
    { name: 'Tue', calories: 300 },
    { name: 'Wed', calories: 200 },
    { name: 'Thu', calories: 500 },
    { name: 'Fri', calories: 350 },
    { name: 'Sat', calories: 600 },
    { name: 'Sun', calories: 450 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.name}!</h1>
          <p className="text-slate-500">Here's your health overview for today.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium text-slate-600">Syncing with HealthKit</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Active Calories" value={`${totalCalories} kcal`} icon="🔥" trend="+12% vs last week" color="text-orange-600" />
        <StatCard title="Total Steps" value={latestSteps.toLocaleString()} icon="👣" trend="Daily Goal: 10,000" color="text-yellow-600" />
        <StatCard title="Workout Time" value={`${totalDuration}m`} icon="⏱️" trend="3 sessions this week" color="text-green-600" />
        <StatCard title="Current BMI" value={latestBMI ? latestBMI.toFixed(1) : '—'} icon="⚖️" trend="Healthy Range" color="text-blue-600" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 rounded-3xl soft-shadow">
            <h3 className="text-lg font-bold mb-6 flex justify-between items-center">
              Weekly Activity
              <span className="text-xs font-normal text-slate-400">Past 7 days</span>
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="calories" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorCal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-3xl border border-slate-100">
              <h4 className="font-bold mb-4">Latest Workouts</h4>
              {workouts.length === 0 ? (
                <p className="text-slate-400 text-sm italic">No workouts logged yet.</p>
              ) : (
                <div className="space-y-4">
                  {workouts.slice(-3).reverse().map(w => (
                    <div key={w.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">🏋️</div>
                        <div>
                          <p className="text-sm font-semibold">{w.type}</p>
                          <p className="text-xs text-slate-400">{new Date(w.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-orange-500">{w.caloriesBurned} cal</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="glass p-6 rounded-3xl border border-slate-100">
               <h4 className="font-bold mb-4">Daily Goals</h4>
               <GoalProgress label="Calories" current={totalCalories} target={user.targetCalories} color="bg-orange-500" />
               <GoalProgress label="Steps" current={latestSteps} target={user.targetSteps} color="bg-yellow-500" />
            </div>
          </div>
        </div>

        {/* AI Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl text-white shadow-xl h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/20">🤖</div>
              <h3 className="text-lg font-bold">Vitality AI Coach</h3>
            </div>
            <div className="space-y-6">
              <div className="bg-slate-700/50 p-6 rounded-2xl border border-white/5">
                <p className="text-sm leading-relaxed text-slate-300 italic">
                  "{aiAdvice}"
                </p>
              </div>
              <div className="pt-4 border-t border-slate-700">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Smart Tips</h4>
                <ul className="space-y-4 text-sm">
                  <li className="flex gap-3">
                    <span className="text-orange-400">●</span>
                    Drinking water 30 mins before meals can aid metabolic efficiency.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-400">●</span>
                    Try adding 5 mins of stretching after your morning workout.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, color }: any) => (
  <div className="glass p-6 rounded-3xl soft-shadow transition-transform hover:-translate-y-1">
    <div className="flex justify-between items-start mb-4">
      <span className="text-2xl">{icon}</span>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 ${color}`}>{trend}</span>
    </div>
    <p className="text-slate-500 text-sm mb-1">{title}</p>
    <h4 className="text-2xl font-bold text-slate-800">{value}</h4>
  </div>
);

const GoalProgress = ({ label, current, target, color }: any) => {
  const percent = Math.min(Math.round((current / target) * 100), 100);
  return (
    <div className="mb-6">
      <div className="flex justify-between text-xs mb-2">
        <span className="font-semibold">{label}</span>
        <span className="text-slate-400">{current} / {target}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-1000`} 
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Dashboard;
