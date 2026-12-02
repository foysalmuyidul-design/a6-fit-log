import { WorkoutItem } from "@/types/types";
import Image from "next/image";
import { Clock, Flame, Star, Check, X } from "lucide-react";
import Link from "next/link";

const SelectedWorkoutCard = ({ item }: { item: WorkoutItem }) => {
  return (
    <div className="bg-[#181b22] border border-white/5 p-3.5 rounded-xl mb-4 flex items-center justify-between gap-4">
      {/* Left Section: Thumbnail & Info */}

      <div className="flex items-center gap-4">
        <Image
          src={item.image}
          width={112}
          height={80}
          className="rounded-lg w-28 h-20 object-cover shrink-0"
          alt={item.name}
        />

        <div className="flex flex-col justify-center">
          <h2 className="text-white font-bold uppercase tracking-wide text-lg leading-tight">
            {item.name}
          </h2>
          <p className="text-gray-400 text-xs mt-0.5">{item.equipment}</p>

          <div className="flex items-center gap-3.5 mt-2.5 text-xs text-gray-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#c5f82a]" />
              {item.duration} min
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#c5f82a] fill-[#c5f82a]" />
              {item.caloriesBurned} kcal
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#c5f82a]" />
              {item.rating}
            </span>
          </div>
        </div>
      </div>

      {/* Right Section: Action Buttons */}
      <div className="flex items-center gap-2.5 shrink-0">
        <Link href={`/workouts/${item.id}`}><button
          type="button"
          className="px-4 py-2 rounded-full bg-[#252932] hover:bg-[#2f3440] text-gray-200 text-xs font-medium transition-colors"
        >
          View Details
        </button></Link>

        <button
          type="button"
          className="px-4 py-2 rounded-full bg-[#c5f82a] hover:bg-[#b5e622] text-black text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
          Mark as Done
        </button>

        <button
          type="button"
          aria-label="Remove workout"
          className="p-2 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
export default SelectedWorkoutCard;





