"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/productData";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all overflow-hidden ${
              isOpen
                ? "bg-[#0b1220] border-sky-400/40 shadow-lg shadow-blue-950/30"
                : "bg-[#090f1c] border-white/10 hover:border-white/20"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/20 self-start shrink-0">
                  {faq.category}
                </span>
                <span className="text-base sm:text-lg font-bold text-white leading-snug">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-sky-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-white/5 mt-1 pt-4">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
