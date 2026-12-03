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


export type WorkoutTab = "plan" | "saved";

// 2. Context shape
export interface FitlogContextType {
  plan: WorkoutItem[];
  setPlan: Dispatch<SetStateAction<WorkoutItem[]>>;
  saved: WorkoutItem[];
  setSaved: Dispatch<SetStateAction<WorkoutItem[]>>;
  completedPlanIds: number[];
  completedSavedIds: number[];
  markWorkoutDone: (id: number, tab: WorkoutTab) => void;
  removeWorkoutDone: (id: number, tab: WorkoutTab) => void;
  isHydrated: boolean;
}

// 3. Provider Component
export interface FitlogProviderProps {
  children: ReactNode;
}


export type WorkoutIdPageProps = {
  params: Promise<{ id: string }>;
};

export interface SelectedWorkoutCardProps {
  item: WorkoutItem;
  activeTab: "plan" | "saved";
  onRemove: (id: number) => void;
}