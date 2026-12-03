"use client";

import {  useFitlog } from "@/context/FitlogContext";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const NavUpdatedPart = () => {
  const { plan, saved } = useFitlog();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  

  const planCount = mounted  ? plan.length : 0;
  const savedCount = mounted  ? saved.length : 0;

  return (
    <div className="navbar-end flex items-center gap-5">
      <Link
        href="/my-plan"
        className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
      >
        <span>Plan</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b6f100] text-xs font-bold text-black">
          {planCount}
        </span>
      </Link>

      <Link
        href="/my-plan"
        className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
      >
        <span>Saved</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#242729] text-xs font-bold text-gray-300">
          {savedCount}
        </span>
      </Link>
    </div>
  );
};

export default NavUpdatedPart;
