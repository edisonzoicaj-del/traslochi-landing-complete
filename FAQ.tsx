'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';
import { faqItems } from '@/lib/seo';
import { analytics } from '@/lib/analytics';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-neutral-background py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[0.16em] text-primary-500">FAQ</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold text-primary-900">Domande frequenti sui traslochi</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqItems.map((faq, index) => {
            const active = open === index;
            return (
              <div key={faq.question} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(active ? -1 : index);
                    if (!active) analytics.faqOpen(faq.question);
                  }}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-lg font-extrabold text-primary-900"
                  aria-expanded={active}
                >
                  {faq.question}
                  <Plus className={`h-5 w-5 shrink-0 transition ${active ? 'rotate-45' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${active ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-neutral-text-muted">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
