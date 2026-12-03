"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const Error = ({ error, reset }: ErrorProps) => {
  useEffect(() => {
    console.error("Fitlog error boundary caught:", error);
  }, [error]);

  return (
    <div className="w-full min-h-[50vh] flex flex-col items-center justify-center text-center px-6 py-12 my-6">
      <div className="max-w-md w-full bg-[#131519] border border-red-500/20 rounded-2xl p-8 shadow-xl">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h2 className="text-xl font-extrabold text-white uppercase tracking-tight mb-2">
          Failed to Load Workouts
        </h2>

        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          {error.message || "Something went wrong while fetching your training data."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#b4e61d] hover:bg-[#c5f52e] text-black font-bold text-sm rounded-full shadow-[0_0_24px_rgba(180,230,29,0.25)] transition-all duration-200 cursor-pointer"
          >
            Try Again
          </button>

          <Link
            href="/my-plan"
            className="w-full sm:w-auto px-6 py-2.5 bg-[#21262d] hover:bg-[#2c323b] text-white font-semibold text-sm rounded-full border border-gray-700 transition-all duration-200"
          >
            View My Plan
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error;
