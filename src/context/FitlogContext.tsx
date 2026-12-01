"use client";

import {
  FitlogContextType,
  FitlogProviderProps,
  WorkoutItem,
} from "@/types/types";
import { createContext, useContext, useState } from "react";

export const FitlogContext = createContext<FitlogContextType | null>(null);

const FitlogProvider = ({ children }: FitlogProviderProps) => {
  const [plan, setPlan] = useState<WorkoutItem[]>([]);
  const [saved, setSaved] = useState<WorkoutItem[]>([]);

  const sharedData: FitlogContextType = {
    plan,
    setPlan,
    saved,
    setSaved,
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
