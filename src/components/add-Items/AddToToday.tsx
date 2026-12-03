"use client";

import { useFitlog } from "@/context/FitlogContext";
import { WorkoutItem } from "@/types/types";
import { CalendarPlus } from "lucide-react";

import { toast } from "react-toastify";

const AddToToday = ({ workout }: { workout: WorkoutItem }) => {
  const { plan, setPlan, completedPlanIds, isHydrated } = useFitlog();

  const activeLiftsCount = isHydrated
    ? plan.filter((item) => !completedPlanIds.includes(item.id)).length
    : 0;

  const isAlreadyAdded =
    isHydrated && plan.some((item) => item.id === workout.id);

  const isPlanFull = isHydrated && activeLiftsCount >= 5 && !isAlreadyAdded;
  const isDisabled = isAlreadyAdded || isPlanFull;

  const handleAddToToday = () => {
    if (isAlreadyAdded) {
      toast.error(`${workout.name} is already in today's plan`);
      return;
    }

    const currentActiveCount = plan.filter(
      (item) => !completedPlanIds.includes(item.id)
    ).length;

    if (currentActiveCount >= 5) {
      toast.warning("Today's plan already has 5 lifts. Finish or remove one first.");
      return;
    }

    setPlan((prevPlan) => [...prevPlan, workout]);
    toast.success(`Added "${workout.name}" to today's plan!`);
  };
  return (
    <button
      type="button"
      onClick={handleAddToToday}
      disabled={isDisabled}
      title={isPlanFull ? "Finish at least one active lift to add more" : undefined}
      className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${
        isAlreadyAdded
          ? "cursor-default bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
          : isPlanFull
            ? "cursor-not-allowed bg-[#21262d] text-gray-500 border border-gray-800 opacity-60"
            : "cursor-pointer bg-[#d4f832] text-black hover:bg-[#c3e628]"
      }`}
    >
      <span>{isPlanFull ? "Plan full (5/5)" : "Add to today's plan"}</span>
      <CalendarPlus className="h-4 w-4" />
    </button>
  );
};
export default AddToToday;
