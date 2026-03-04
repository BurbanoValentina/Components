export default function FormReviewCard() {
  return (
    <div className="bg-indigo-600 rounded-2xl p-4 sm:p-5 text-white">

      {/* Top row */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-base">✓</span>
        </div>
        <span className="bg-green-400 text-white text-xs font-bold px-4 py-1.5 rounded-full">
          Completed
        </span>
      </div>

      {/* Content */}
      <p className="text-indigo-300 text-sm font-medium mb-1">Card Details</p>
      <h2 className="text-xl sm:text-2xl font-bold mb-2">Form Review</h2>
      <p className="text-indigo-200 text-xs leading-relaxed mb-4">
        Application and forms will go through a step by step review process.
      </p>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-full">
          In Progress
        </span>
        <span className="text-indigo-300 text-sm font-medium">Step 2</span>
      </div>

    </div>
  );
}
