"use client";

import { useMemo, useState } from "react";

export default function Page() {
  const [bill, setBill] = useState("");

  //  จะคิดทิป 5%
  const [useTip5, setUseTip5] = useState<boolean>(true);

  const [tip, setTip] = useState(0);
  const [total, setTotal] = useState(0);

  const billNumber = useMemo(() => {
    const b = Number(bill);
    return Number.isFinite(b) && b >= 0 ? b : 0;
  }, [bill]);

  const calculate = () => {
    const t = useTip5 ? (billNumber * 5) / 100 : 0;
    setTip(t);
    setTotal(billNumber + t);
  };

  const fmt = (n: number) => n.toFixed(2);

  return (
    <div className="min-h-screen grid place-items-center p-[18px] font-sans bg-gradient-to-br from-indigo-50 via-violet-50 to-indigo-100">
      <div className="w-full max-w-[860px] rounded-[22px] p-4 bg-white/70 border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-[10px]">
        {/* Header */}
        <div className="flex items-center justify-between p-[14px] rounded-[18px] text-white bg-gradient-to-br from-indigo-600 to-violet-600">
          <div>
            <div className="font-black text-[20px] tracking-[0.2px]">
              My Tip Calculator
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mt-[14px] grid gap-[14px] grid-cols-1 md:grid-cols-[1.15fr_0.85fr]">
          {/* Left */}
          <div className="rounded-[18px] p-4 bg-white/75 border border-indigo-500/15">
            <label className="font-extrabold text-gray-700">Bill Amount</label>

            <div className="mt-[10px] flex items-center gap-[10px] p-3 rounded-[14px] border border-slate-400/60 bg-white/90">
              <span className="font-black text-indigo-600 bg-indigo-600/10 px-[10px] py-[6px] rounded-[12px]">
                ฿
              </span>
              <input
                value={bill}
                onChange={(e) => setBill(e.target.value)}
                inputMode="decimal"
                placeholder="ใส่จำนวนเงิน เช่น 100"
                className="w-full bg-transparent outline-none border-none text-[16px] text-gray-900"
              />
            </div>

            {/* Tip 5% */}
            <div className="mt-4">
              <div className="font-extrabold text-gray-700">
                Tip
              </div>

              <button
                onClick={() => setUseTip5((v) => !v)}
                className={[
                  "mt-2 w-full py-3 rounded-[14px] font-black border transition active:scale-[0.99]",
                  useTip5
                    ? "text-white border-indigo-500/25 bg-gradient-to-br from-indigo-600 to-violet-600"
                    : "text-gray-900 border-slate-400/50 bg-white/90 hover:bg-white",
                ].join(" ")}
              >
                {useTip5 ? "5%" : "5%"}
              </button>
            </div>

            <div className="mt-[14px] flex gap-[10px]">
              <button
                onClick={calculate}
                className="flex-1 py-3 px-3 rounded-[14px] font-black text-white
                           border border-indigo-500/25
                           bg-gradient-to-br from-indigo-600 to-violet-600
                           active:scale-[0.99] transition"
              >
                Calculate
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-[18px] p-4 flex flex-col gap-3
                          bg-gradient-to-br from-violet-600 to-indigo-600
                          border border-white/20">
            <div className="bg-white/90 rounded-[16px] p-[14px] flex items-center justify-between
                            shadow-[0_8px_22px_rgba(0,0,0,0.10)] border border-white/25">
              <div className="font-extrabold text-gray-700">Tip</div>
              <div className="font-black text-[18px] text-gray-900">
                ฿{fmt(tip)}
              </div>
            </div>

            <div className="bg-white/90 rounded-[16px] p-[14px] flex items-center justify-between
                            shadow-[0_8px_22px_rgba(0,0,0,0.10)] border border-white/25">
              <div className="font-extrabold text-gray-700">Total</div>
              <div className="font-black text-[18px] text-gray-900">
                ฿{fmt(total)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
