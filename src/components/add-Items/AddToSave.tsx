"use client"

import { FitlogContext } from "@/context/FitlogContext";
import { WorkoutItem } from "@/types/types";
import { useContext } from "react";
import { toast } from "react-toastify";
import { Bookmark } from "lucide-react";

const AddToSave = ({workout}:{workout:WorkoutItem}) => {

    const context = useContext(FitlogContext)

    if (!context) {
    throw new Error("AddToToday must be used within a FitlogProvider");
    }

    
    const { saved, setSaved } = context

    // Check if this workout is already in today's plan
  const isAlreadyAdded = saved.some((item) => item.id === workout.id);

    const handleAddToSave = () => {
    if (isAlreadyAdded) {toast.error(`${workout.name} is already in save's plan`); return };
    setSaved((prevPlan) => [...prevPlan, workout]);
    toast.success(`Added "${workout.name}" to save's plan!`);
    }
    return (
        
              
              
        <button
              type="button"
              onClick={()=>handleAddToSave()}

              
              
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#14171a] px-4 py-3 text-xs font-semibold text-gray-200 transition hover:border-white/20 hover:bg-[#1a1e22]"
            >
              <Bookmark className="h-4 w-4 text-gray-400" />
              <span>Save for later</span>
            </button>
    );
};
export default AddToSave


