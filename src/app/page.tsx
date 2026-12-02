import Banner from "@/components/frontpage/Banner";
import WorkoutCard from "@/components/WorkoutCard";
import { WorkoutItem } from "@/types/types";
import { Suspense } from "react";

const LibrarySkeleton = () => (
  <div className="mt-10">
    <p className="mb-4 text-sm text-gray-400">Loading workouts…</p>
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-80 animate-pulse rounded-2xl border border-white/5 bg-[#111315]"
        />
      ))}
    </div>
  </div>
);

const DataFetch = async () => {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  if (!res.ok) throw new Error("Failed to fetch workouts");
  const data: WorkoutItem[] = await res.json();

  return (
    <section id="library" className="scroll-mt-24 pt-6">
      <h2 className="text-2xl font-bold">THE LIBRARY</h2>
      <p className="mb-5">Twelve lifts covering every major muscle group.</p>

      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((item: WorkoutItem, index: number) => (
          <WorkoutCard key={index} workout={item} />
        ))}
      </div>
    </section>
  );
};

const page = () => {
  return (
    <div className="mt-10">
      <Banner />
      <Suspense fallback={<LibrarySkeleton />}>
        <DataFetch />
      </Suspense>
    </div>
  );
};

export default page;
