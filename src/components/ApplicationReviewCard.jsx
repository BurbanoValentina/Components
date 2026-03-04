export default function ApplicationReviewCard() {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-indigo-400 font-bold text-sm">✓</span>
        </div>
        <div>
          <p className="text-indigo-400 text-xs font-semibold tracking-widest uppercase">Step 2</p>
          <h3 className="text-slate-800 text-base font-bold">Application Review</h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-500 text-xs leading-relaxed mb-4">
        Application and forms will go through a step by step review process.
      </p>

      {/* Timer box */}
      <div className="bg-slate-50 rounded-xl p-3">
        <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-1">Time Remaining</p>
        <p className="text-indigo-600 text-lg sm:text-xl font-bold mb-2">48 hours</p>
        {/* Progress bar */}
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div className="bg-indigo-600 h-2 rounded-full w-5/12"></div>
        </div>
      </div>

    </div>
  );
}
