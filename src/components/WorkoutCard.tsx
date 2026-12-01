import { WorkoutItem } from "@/types/types";
import Image from "next/image";
import Link from "next/link";

const WorkoutCard = ({ workout }: { workout: WorkoutItem }) => {
  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="group block overflow-hidden rounded-2xl border border-white/5 bg-[#111315] transition-all duration-200 hover:-translate-y-1 hover:border-white/15"
    >
      {/* Top Image */}
      <div className="relative h-56 w-full overflow-hidden bg-[#181b1e]">
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="p-6">
        {/* Muscle Group Pills */}
        <div className="flex flex-wrap gap-2">
          {workout.muscleGroups.map((muscle) => (
            <span
              key={muscle}
              className="rounded-full bg-[#b6f100] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black"
            >
              {muscle}
            </span>
          ))}
        </div>

        {/* Workout Name */}
        <h3 className="mt-4 text-xl font-black uppercase tracking-tight text-white transition-colors group-hover:text-[#b6f100]">
          {workout.name}
        </h3>

        {/* Equipment Subtitle */}
        <p className="mt-1 text-sm text-gray-400">{workout.equipment}</p>

        {/* Bottom Stats Row */}
        <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-xs font-medium text-gray-400">
          {/* Duration */}
          <span className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 7v5l3 2" />
            </svg>
            {workout.duration} min
          </span>

          {/* Calories */}
          <span className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-gray-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2c.5 3.5-1.5 5.5-3 7.5-1.2 1.6-2 3.2-2 5.2A5 5 0 0 0 12 20a5 5 0 0 0 5-5.3c0-2.8-1.8-5.2-3.5-7.2-.4 1.6-1.4 2.5-2.5 2.5.6-2.2.8-4.8 1-8Z" />
            </svg>
            {workout.caloriesBurned} kcal
          </span>

          {/* Rating */}
          <span className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
            {workout.rating}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default WorkoutCard;
