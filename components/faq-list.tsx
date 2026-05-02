"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/product";

export function FaqList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="glass rounded-[1.75rem] p-1">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 rounded-[1.45rem] px-5 py-4 text-left"
            >
              <span className="text-lg font-semibold">{item.question}</span>
              <span className="text-2xl text-[var(--brand)]">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? (
              <div className="px-5 pb-5 text-[15px] leading-7 text-[rgba(31,47,29,0.76)]">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
