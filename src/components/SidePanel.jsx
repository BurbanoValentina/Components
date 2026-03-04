const steps = [
  { number: 1, label: "STEP 1", title: "Basic Details",       done: true,  active: true  },
  { number: 2, label: "STEP 2", title: "Company Details",     done: true,  active: true  },
  { number: 3, label: "STEP 3", title: "Subscription Plan",   done: false, active: true  },
  { number: 4, label: "STEP 4", title: "Payment Details",     done: false, active: false },
];

export default function SidePanel() {
  return (
    <div className="bg-indigo-50 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-full">

      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
          </div>
          <span className="text-slate-500 text-sm font-medium">Paso a paso</span>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-4">
          {steps.map((step) => (
            <div key={step.number} className="flex items-center gap-4">

              {/* Badge */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
                ${step.done
                  ? "bg-green-400 text-white"
                  : step.active
                    ? "bg-white border-2 border-indigo-300 text-indigo-500"
                    : "bg-white border border-slate-200 text-slate-400"
                }`}>
                {step.number}
              </div>

              {/* Text */}
              <div>
                <p className={`text-xs font-semibold tracking-widest uppercase
                  ${step.active ? "text-slate-400" : "text-slate-300"}`}>
                  {step.label}
                </p>
                <p className={`text-sm font-bold
                  ${step.active ? "text-slate-700" : "text-slate-400"}`}>
                  {step.title}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Contact us */}
      <div className="bg-white rounded-xl p-3 flex items-center gap-3 mt-5">
        <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center text-slate-400 font-bold text-sm flex-shrink-0">
          ?
        </div>
        <div>
          <p className="text-slate-400 text-xs">Having troubles?</p>
          <p className="text-slate-700 text-sm font-bold">Contact us</p>
        </div>
      </div>

    </div>
  );
}
