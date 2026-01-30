
import { User, Workout, StepLog, BMILog, ContactMessage } from '../types';

const KEYS = {
  USERS: 'vf_users',
  WORKOUTS: 'vf_workouts',
  STEPS: 'vf_steps',
  BMI: 'vf_bmi',
  MESSAGES: 'vf_messages',
  CURRENT_USER: 'vf_current_user'
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const storageService = {
  // Authentication
  async getCurrentUser(): Promise<User | null> {
    const user = localStorage.getItem(KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  async login(email: string): Promise<User> {
    await delay(800);
    const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    let user = users.find(u => u.email === email);
    
    if (!user) {
      // Mock signup for this demo
      user = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0],
        email,
        targetCalories: 2500,
        targetSteps: 10000
      };
      users.push(user);
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }
    
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  },

  async logout(): Promise<void> {
    localStorage.removeItem(KEYS.CURRENT_USER);
  },

  // Workouts
  async getWorkouts(userId: string): Promise<Workout[]> {
    const workouts: Workout[] = JSON.parse(localStorage.getItem(KEYS.WORKOUTS) || '[]');
    return workouts.filter(w => w.userId === userId);
  },

  async addWorkout(workout: Omit<Workout, 'id'>): Promise<Workout> {
    await delay(300);
    const workouts: Workout[] = JSON.parse(localStorage.getItem(KEYS.WORKOUTS) || '[]');
    const newWorkout = { ...workout, id: Math.random().toString(36).substr(2, 9) };
    workouts.push(newWorkout);
    localStorage.setItem(KEYS.WORKOUTS, JSON.stringify(workouts));
    return newWorkout;
  },

  // Steps
  async getSteps(userId: string): Promise<StepLog[]> {
    const steps: StepLog[] = JSON.parse(localStorage.getItem(KEYS.STEPS) || '[]');
    return steps.filter(s => s.userId === userId);
  },

  async addSteps(stepLog: Omit<StepLog, 'id'>): Promise<StepLog> {
    await delay(300);
    const steps: StepLog[] = JSON.parse(localStorage.getItem(KEYS.STEPS) || '[]');
    const newLog = { ...stepLog, id: Math.random().toString(36).substr(2, 9) };
    steps.push(newLog);
    localStorage.setItem(KEYS.STEPS, JSON.stringify(steps));
    return newLog;
  },

  // BMI
  async getBMILogs(userId: string): Promise<BMILog[]> {
    const logs: BMILog[] = JSON.parse(localStorage.getItem(KEYS.BMI) || '[]');
    return logs.filter(l => l.userId === userId);
  },

  async addBMILog(log: Omit<BMILog, 'id'>): Promise<BMILog> {
    await delay(300);
    const logs: BMILog[] = JSON.parse(localStorage.getItem(KEYS.BMI) || '[]');
    const newLog = { ...log, id: Math.random().toString(36).substr(2, 9) };
    logs.push(newLog);
    localStorage.setItem(KEYS.BMI, JSON.stringify(logs));
    return newLog;
  },

  // Contact
  async sendMessage(msg: Omit<ContactMessage, 'id' | 'timestamp'>): Promise<void> {
    await delay(600);
    const msgs: ContactMessage[] = JSON.parse(localStorage.getItem(KEYS.MESSAGES) || '[]');
    msgs.push({
      ...msg,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    });
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(msgs));
  }
};
