export default function PaymentPanel() {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between h-full">

      {/* Top */}
      <div>

        {/* Header */}
          <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              S
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase">Step 4/5</p>
              <h3 className="text-slate-800 text-base font-bold">Payment Details</h3>
            </div>
          </div>
          <span className="text-indigo-600 text-sm font-semibold">In progress</span>
        </div>

        {/* Card Details */}
        <div className="mb-4">
          <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase mb-2">Card Details</p>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Alex Parkinson"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
            />
            <input
              type="text"
              placeholder="4858 3445 1222 3344"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Expiry"
                className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
              />
              <input
                type="text"
                placeholder="CVV"
                className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Billing Address */}
        <div>
          <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase mb-2">Billing Address</p>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Street Address"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="City"
                className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
              />
              <input
                type="text"
                placeholder="State"
                className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-indigo-400 placeholder-slate-400"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 mt-4">
        <button className="border border-slate-200 text-slate-600 text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-50 transition-colors w-full sm:w-auto">
          Previous
        </button>
        <button className="bg-indigo-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors w-full sm:w-auto">
          Next
        </button>
      </div>

    </div>
  );
}
