"use client";

import { FitlogContext } from "@/context/FitlogContext";
import Link from "next/link";

import { useContext, useState } from "react";

type SortOption = "rating" | "duration" | "calories" | null;

const Page = () => {
  const [activeTab, setActiveTab] = useState<"plan" | "saved">("plan");

  const [sortBy, setSortBy] = useState<SortOption>(null);

  const context = useContext(FitlogContext);

  if (!context) {
    throw new Error("AddToToday must be used within a FitlogProvider");
  }

  const { plan, setPlan, saved, setSaved } = context;

  const rawData = activeTab === "plan" ? plan : saved;

  // Create a shallow copy before sorting so context state isn't mutated
  // Keep original sequence when sortBy is null; otherwise sort a shallow copy

  const renderedData = sortBy
    ? [...rawData].sort((a, b) => {
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "duration") return (b.duration || 0) - (a.duration || 0);
        if (sortBy === "calories")
          return (b.caloriesBurned || 0) - (a.caloriesBurned || 0);
        return 0;
      })
    : rawData;

  const handleSelectedSorting = (sortingValue: SortOption) => {
    setSortBy(sortingValue);
    // Close DaisyUI dropdown after selection
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const totalMinutes = renderedData.reduce(
    (sum, item) => sum + (item.duration || 0),
    0,
  );
  const totalCalories = renderedData.reduce(
    (sum, item) => sum + (item.caloriesBurned || 0),
    0,
  );

  const sortLabels: Record<Exclude<SortOption, null>, string> = {
    duration: "Duration",
    rating: "Rating",
    calories: "Calories",
  };

  return (
    <div className="w-full">
      <div className="my-10">
        <h1 className="text-3xl font-bold">MY PLAN</h1>
        <h2 className="text-lg font-semibold">
          Cap of five lifts for today. Finish them, then load more.
        </h2>
      </div>

      {/* Stats Card */}

      <div className="grid grid-cols-3 w-full bg-[#131519] border border-white/5 rounded-2xl p-6 mb-8">
        <div>
          <p className="text-xs text-gray-500 font-medium mb-1">Exercises</p>
          <p className="text-3xl font-extrabold text-[#b4e61d]">
            {renderedData.length}
          </p>
        </div>

        <div className="border-l border-gray-500/20 pl-3 md:pl-9">
          <p className="text-xs text-gray-500 font-medium mb-1">Minutes</p>
          <p className="text-3xl font-extrabold text-white">{totalMinutes}</p>
        </div>

        <div className="border-l border-gray-500/20 pl-3 md:pl-9">
          <p className="text-xs text-gray-500 font-medium mb-1">Calories</p>
          <p className="text-3xl font-extrabold text-white">{totalCalories}</p>
        </div>
      </div>

      {/* Toggle & Sort Row */}

      <div className="flex p-1 bg-[#161b22] rounded-xl border border-gray-800 mb-5 justify-between items-center">
        <div className="flex items-center">
          <button
            onClick={() => setActiveTab("plan")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === "plan"
                ? "bg-[#21262d] text-white shadow-sm border border-gray-700"
                : "text-gray-400 hover:text-gray-200 border border-transparent"
            }`}
          >
            Today&apos;s Plan
          </button>

          <button
            onClick={() => setActiveTab("saved")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === "saved"
                ? "bg-[#21262d] text-white shadow-sm border border-gray-700"
                : "text-gray-400 hover:text-gray-200 border border-transparent"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-3">
          <h2 className="text-sm text-gray-400">Sory by</h2>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn m-1">
              {sortBy ? sortLabels[sortBy] : "Default"}{" "}
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li
                onClick={() => handleSelectedSorting(null)}
                className={`cursor-pointer hover:bg-gray-50/10 pl-3 py-1.5 rounded-md ${
                  sortBy === null ? "text-[#b4e61d] font-semibold" : ""
                }`}
              >
                Default
              </li>
              {(["duration", "rating", "calories"] as Exclude<SortOption, null>[]).map(
                (option) => (
                  <li
                    key={option}
                    onClick={() => handleSelectedSorting(option)}
                    className={`cursor-pointer hover:bg-gray-50/10 pl-3 py-1.5 rounded-md ${
                      sortBy === option ? "text-[#b4e61d] font-semibold" : ""
                    }`}
                  >
                    {sortLabels[option]}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>


      {renderedData.length > 0 ? renderedData.map((item, index) => (
        <h1 className="mb-10" key={index}>
          {item.name} - {item.rating} - {item.duration} - {item.caloriesBurned}
        </h1>
      )) : <div className="w-full min-h-[40vh] bg-[#131519]/70 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-center px-6 py-12 mb-10">
      <h3 className="text-xl font-extrabold text-white tracking-tight uppercase mb-2">
        NOTHING HERE YET
      </h3>
      <p className="text-sm text-gray-400 mb-6">
        Browse the library and add a lift to get today moving.
      </p>
      <Link
        href="/workouts"
        className="px-7 py-2.5 bg-[#b4e61d] hover:bg-[#c5f52e] text-black font-bold text-sm rounded-full shadow-[0_0_24px_rgba(180,230,29,0.25)] transition-all duration-200"
      >
        Go to workouts
      </Link>
    </div>}




    
    </div>
  );
};
export default Page;


