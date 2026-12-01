import { WorkoutIdPageProps, WorkoutItem } from "@/types/types";
import Image from "next/image";
import { Suspense } from "react";
import { Bookmark, CalendarPlus } from "lucide-react";


const LibrarySkeleton = () => (
  <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        className="h-80 animate-pulse rounded-2xl border border-white/5 bg-[#111315]"
      />
    ))}
  </div>
);


const DataFetch = async ({params}:WorkoutIdPageProps) => {
    const {id} = await params
  const res = await fetch(`https://api.abcz.workers.dev/api/fitlog/${id}`);
  if (!res.ok) throw new Error("Failed to fetch workouts");
  const workout: WorkoutItem = await res.json();

  const specs = [
    { label: "EQUIPMENT", value: workout.equipment },
    { label: "DIFFICULTY", value: workout.difficulty },
    { label: "SETS", value: workout.sets },
    { label: "REPS", value: workout.reps },
    { label: "DURATION", value: `${workout.duration} min` },
    { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
    { label: "RATING", value: workout.rating.toFixed(1) },
  ];

  return (
    <div className="mt-10">
      <section className="mx-auto max-w-6xl px-4 py-8 text-white">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left: Workout Image */}
        <div className="relative min-h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111315] lg:min-h-[620px]">
          <Image
            src={workout.image}
            alt={workout.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Right: Workout Info Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0f10] p-6 sm:p-8">
          <div>
            {/* Title & Description */}
            <h1 className="text-2xl font-black uppercase tracking-wide text-white sm:text-3xl">
              {workout.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {workout.description}
            </p>

            {/* Muscle Group Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {workout.muscleGroups.map((group) => (
                <span
                  key={group}
                  className="rounded-full bg-[#d4f832] px-3 py-1 text-xs font-bold text-black"
                >
                  {group}
                </span>
              ))}
            </div>

            {/* Specs Table */}
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#131619]">
              {specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between px-4 py-3 text-xs ${
                    index !== specs.length - 1 ? "border-b border-white/5" : ""
                  }`}
                >
                  <span className="font-semibold tracking-wider text-gray-400">
                    {spec.label}
                  </span>
                  <span className="font-semibold text-gray-200">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Instructions */}
            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-white">
                INSTRUCTIONS
              </h2>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-gray-300">
                {workout.instructions.map((step, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="font-semibold text-gray-500">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              
              className="flex items-center justify-center gap-2 rounded-xl bg-[#d4f832] px-4 py-3 text-xs font-bold text-black transition hover:bg-[#c3e628]"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Add to today&apos;s plan</span>
            </button>

            <button
              type="button"
              
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#14171a] px-4 py-3 text-xs font-semibold text-gray-200 transition hover:border-white/20 hover:bg-[#1a1e22]"
            >
              <Bookmark className="h-4 w-4 text-gray-400" />
              <span>Save for later</span>
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

const page = ({params}:WorkoutIdPageProps) => {
  return (
    <Suspense fallback={<LibrarySkeleton />}>
      <DataFetch params = {params} />
    </Suspense>
  );
};

export default page;

