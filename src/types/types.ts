import { Dispatch, ReactNode, SetStateAction } from "react";

// 1. Strict interface matching your workout object
export interface WorkoutItem {
  id: number;
  name: string;
  image: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | string; // Union type for autocomplete + fallback
  duration: number;
  caloriesBurned: number;
  sets: number;
  reps: string;
  rating: number;
  description: string;
  instructions: string[];
}

// 2. Context shape
export interface FitlogContextType {
  plan: WorkoutItem[];
  setPlan: Dispatch<SetStateAction<WorkoutItem[]>>;
  saved: WorkoutItem[];
  setSaved: Dispatch<SetStateAction<WorkoutItem[]>>;
}

// 3. Provider Component
export interface FitlogProviderProps {
  children: ReactNode;
}


export type WorkoutIdPageProps = {
  params: Promise<{ id: string }>;
};