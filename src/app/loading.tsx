const Loading = () => {
  return (
    <div className="w-full min-h-[35vh] bg-[#131519]/70 border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center px-6 py-12 my-6">
      <span className="loading loading-spinner loading-lg text-[#b4e61d] mb-4"></span>
      <p className="text-base font-semibold text-gray-200 tracking-wide">
        Loading workouts…
      </p>
    </div>
  );
};

export default Loading;
