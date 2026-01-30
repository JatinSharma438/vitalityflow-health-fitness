
export interface User {
  id: string;
  name: string;
  email: string;
  targetCalories: number;
  targetSteps: number;
}

export interface Workout {
  id: string;
  userId: string;
  type: string;
  duration: number; // in minutes
  caloriesBurned: number;
  date: string;
}

export interface StepLog {
  id: string;
  userId: string;
  steps: number;
  date: string;
}

export interface BMILog {
  id: string;
  userId: string;
  weight: number;
  height: number;
  bmi: number;
  category: 'Underweight' | 'Healthy' | 'Overweight' | 'Obese';
  date: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
};
