"use client"

import { FitlogContext } from "@/context/FitlogContext";
import { WorkoutItem } from "@/types/types";
import { CalendarPlus } from "lucide-react";
import { useContext } from "react";
import { toast } from "react-toastify";

const AddToToday = ({workout}:{workout:WorkoutItem}) => {

    const context = useContext(FitlogContext)

    if (!context) {
    throw new Error("AddToToday must be used within a FitlogProvider");
    }

    
    const { plan, setPlan } = context

    // Check if this workout is already in today's plan
  const isAlreadyAdded = plan.some((item) => item.id === workout.id);

    const handleAddToToday = () => {
    if (isAlreadyAdded) {toast.error(`${workout.name} is already in today's plan`); return };
    setPlan((prevPlan) => [...prevPlan, workout]);
    toast.success(`Added "${workout.name}" to today's plan!`);
    }
    return (
        <button
              type="button"
              onClick={()=>handleAddToToday()}

              
              
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${
        isAlreadyAdded
          ? "cursor-default bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
          : "bg-[#d4f832] text-black hover:bg-[#c3e628]"
      }`}
            >
                <span>Add to today&apos;s plan</span>
                <CalendarPlus className="h-4 w-4" />
              
            </button>
    );
};
export default AddToToday


