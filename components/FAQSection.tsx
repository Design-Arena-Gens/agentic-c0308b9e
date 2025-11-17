'use client';

import { useState } from 'react';
import { faqs } from '@/lib/data';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24">
      <div className="section-container">
        <h2 className="section-title">پرسش‌های پرتکرار</h2>
        <p className="section-subtitle">اگر جواب سوال خود را پیدا نکردید، با ما در میان بگذارید.</p>
        <div className="mt-16 space-y-4">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/60">
                <button
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right text-lg font-medium text-white"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 transition ${open ? 'rotate-180 text-primary' : ''}`} />
                </button>
                {open ? (
                  <div className="px-6 pb-6 text-sm leading-relaxed text-slate-300">{faq.answer}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
