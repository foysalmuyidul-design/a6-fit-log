import WorkoutCard from "@/components/WorkoutCard";
import { WorkoutItem } from "@/types/types";



const DataFetch = async () => {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  if (!res.ok) throw new Error("Failed to fetch workouts");
  const data: WorkoutItem[] = await res.json();

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold">THE LIBRARY</h2>
      <p className="mb-5">Twelve lifts covering every major muscle group.</p>

      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((item: WorkoutItem, index: number) => (
          <WorkoutCard key={index} workout={item} />
        ))}
      </div>
    </div>
  );
};

const page = () => {
  return (
    
      <DataFetch />
    
  );
};

export default page;






