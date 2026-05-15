export default function SkeletonCard() {
  return (
    <div className="relative overflow-hidden bg-white p-5 rounded-xl shadow mb-4">

      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-[shimmer_1.5s_infinite]"></div>

      <div className="h-5 bg-gray-300 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>

      <div className="flex justify-between mt-3">
        <div className="h-4 bg-gray-300 w-1/3 rounded"></div>
        <div className="h-4 bg-gray-300 w-1/4 rounded"></div>
      </div>

    </div>
  );
}
