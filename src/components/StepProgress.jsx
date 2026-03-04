const steps = [
  { number: 1, label: "Step 1", title: "Card Details",       done: true    },
  { number: 2, label: "Step 2", title: "Form Review",        done: true    },
  { number: 3, label: "Step 3", title: "Authenticate OTP",   current: true },
  { number: 4, label: "Step 4", title: "Create Code",        upcoming: true},
];

export default function StepProgress() {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm overflow-x-auto">
      <div className="flex items-center min-w-[280px]">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">

            {/* Node */}
            <div className="flex flex-col items-center flex-shrink-0">
              <span className={`text-[10px] sm:text-xs font-medium mb-1 sm:mb-2 hidden sm:inline
                ${step.current ? "text-indigo-600" : "text-slate-400"}`}>
                {step.label}
              </span>

              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold
                ${step.done
                  ? "bg-green-400 text-white"
                  : step.current
                    ? "border-2 border-indigo-600 text-indigo-600"
                    : "border border-slate-200 text-slate-400"
                }`}>
                {step.done ? "✓" : step.number}
              </div>

              <span className={`text-[10px] sm:text-xs font-semibold mt-1 sm:mt-2 text-center max-w-[64px] leading-tight
                ${step.current ? "text-indigo-600 font-bold" : "text-slate-500"}`}>
                {step.title}
              </span>
            </div>

            {/* Connector */}
            {index < steps.length - 1 && (
              <div className="flex-1 mx-1 sm:mx-2 mb-4 sm:mb-5">
                <div className={`h-0.5 sm:h-1 rounded-full ${step.done ? "bg-indigo-500" : "bg-slate-200"}`}></div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
