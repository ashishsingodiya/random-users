const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center border border-gray-100 overflow-hidden relative animate-pulse">
      <div className="absolute top-0 w-full h-24 bg-gray-200 rounded-t-2xl"></div>

      <div className="w-24 h-24 rounded-full mb-4 border-4 border-white shadow-md relative z-10 bg-gray-300"></div>

      <div className="h-6 bg-gray-300 rounded w-1/2 relative z-10 mt-1 mb-2"></div>

      <div className="h-4 bg-gray-200 rounded w-1/3 mb-6 mt-1"></div>

      <div className="w-full bg-gray-50 rounded-xl p-4 space-y-4">
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-gray-300 mr-3 shrink-0"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-gray-300 mr-3 shrink-0"></div>
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-gray-300 mr-3 shrink-0"></div>
          <div className="h-4 bg-gray-300 rounded w-2/5"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
