export default function FullPageLoader() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="text-center">

        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin mx-auto mb-4"></div>

        <p className="text-gray-600">Loading application...</p>

      </div>

    </div>
  );
}