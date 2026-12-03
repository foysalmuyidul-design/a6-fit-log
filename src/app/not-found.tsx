import Link from "next/link";

const NotFound = () => {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-16">
      <div className="max-w-md w-full bg-[#131519] border border-white/5 rounded-2xl p-10 shadow-xl">
        <p className="text-7xl font-extrabold text-[#b4e61d] tracking-tighter mb-2">
          404
        </p>

        <h1 className="text-2xl font-bold text-white uppercase tracking-tight mb-3">
          Off Track
        </h1>

        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          The page or workout route you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-2.5 bg-[#b4e61d] hover:bg-[#c5f52e] text-black font-bold text-sm rounded-full shadow-[0_0_24px_rgba(180,230,29,0.25)] transition-all duration-200"
          >
            Back to Home
          </Link>

          <Link
            href="/workouts"
            className="w-full sm:w-auto px-6 py-2.5 bg-[#21262d] hover:bg-[#2c323b] text-white font-semibold text-sm rounded-full border border-gray-700 transition-all duration-200"
          >
            Browse Workouts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
