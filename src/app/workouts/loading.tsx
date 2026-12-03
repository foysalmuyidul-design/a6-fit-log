const Loading = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-12">
      <span className="loading loading-spinner loading-lg text-[#b4e61d] mb-4"></span>
      <p className="text-base font-semibold text-gray-200 tracking-wide">
        Loading workouts for workouts route
      </p>
    </div>
  );
};

export default Loading;
