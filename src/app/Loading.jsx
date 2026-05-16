export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Animated Spinner */}
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-amber-200 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-amber-600 rounded-full animate-spin"></div>
      </div>
      <p className="mt-6 text-gray-600 text-lg font-medium animate-pulse">
        Loading Flavor Haven...
      </p>
      <p className="mt-2 text-gray-400">Please wait while we prepare something delicious.</p>
    </div>
  );
}