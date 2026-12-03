"use client";

import {
  FitlogContextType,
  FitlogProviderProps,
  WorkoutItem,
  WorkoutTab,
} from "@/types/types";
import { createContext, useContext, useEffect, useState } from "react";

export const FitlogContext = createContext<FitlogContextType | undefined>(
  undefined,
);

const FitlogProvider = ({ children }: FitlogProviderProps) => {
  const [plan, setPlan] = useState<WorkoutItem[]>([]);
  const [saved, setSaved] = useState<WorkoutItem[]>([]);
  const [completedPlanIds, setCompletedPlanIds] = useState<number[]>([]);
  const [completedSavedIds, setCompletedSavedIds] = useState<number[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // 1. Load saved data from localStorage on initial mount
  useEffect(() => {
    try {
      const storedPlan = localStorage.getItem("fitlog_plan");
      const storedSaved = localStorage.getItem("fitlog_saved");
      const storedCompletedPlan = localStorage.getItem("fitlog_completed_plan");
      const storedCompletedSaved = localStorage.getItem(
        "fitlog_completed_saved",
      );

      if (storedPlan) setPlan(JSON.parse(storedPlan));
      if (storedSaved) setSaved(JSON.parse(storedSaved));
      if (storedCompletedPlan)
        setCompletedPlanIds(JSON.parse(storedCompletedPlan));
      if (storedCompletedSaved)
        setCompletedSavedIds(JSON.parse(storedCompletedSaved));
    } catch (error) {
      console.error("Failed to load Fitlog data from localStorage:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // 2. Sync changes back to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem("fitlog_plan", JSON.stringify(plan));
  }, [plan, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem("fitlog_saved", JSON.stringify(saved));
  }, [saved, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(
      "fitlog_completed_plan",
      JSON.stringify(completedPlanIds),
    );
  }, [completedPlanIds, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(
      "fitlog_completed_saved",
      JSON.stringify(completedSavedIds),
    );
  }, [completedSavedIds, isHydrated]);

  const markWorkoutDone = (id: number, tab: WorkoutTab) => {
    if (tab === "plan") {
      setCompletedPlanIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    } else {
      setCompletedSavedIds((prev) =>
        prev.includes(id) ? prev : [...prev, id],
      );
    }
  };

  const removeWorkoutDone = (id: number, tab: WorkoutTab) => {
    if (tab === "plan") {
      setCompletedPlanIds((prev) => prev.filter((itemId) => itemId !== id));
    } else {
      setCompletedSavedIds((prev) => prev.filter((itemId) => itemId !== id));
    }
  };

  const sharedData: FitlogContextType = {
    plan,
    setPlan,
    saved,
    setSaved,
    completedPlanIds,
    completedSavedIds,
    markWorkoutDone,
    removeWorkoutDone,
    isHydrated,
  };

  return (
    <FitlogContext.Provider value={sharedData}>
      {children}
    </FitlogContext.Provider>
  );
};

export const useFitlog = () => {
  const context = useContext(FitlogContext);
  if (!context) {
    throw new Error("useFitlog must be used within a FitlogProvider");
  }
  return context;
};

export default FitlogProvider;
