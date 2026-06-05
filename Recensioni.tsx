'use client';

import { CheckCircle2, Quote, Star } from 'lucide-react';
import { reviews } from '@/lib/seo';

export default function Recensioni() {
  return (
    <section id="recensioni" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.16em] text-secondary-500">Recensioni</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-primary-900">Clienti sereni, traslochi riusciti</h2>
        </div>
        <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {reviews.map((review) => (
            <article key={review.name} className="min-w-[86%] snap-center rounded-2xl border border-neutral-border bg-neutral-background p-6 shadow-md md:min-w-0">
              <Quote className="mb-4 h-8 w-8 text-primary-300" />
              <div className="mb-4 flex gap-1 text-secondary-500">
                {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-5 w-5 fill-current" />)}
              </div>
              <p className="leading-7 text-neutral-text">{review.body}</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-heading font-extrabold text-primary-900">{review.name}</p>
                  <p className="text-sm text-neutral-text-muted">{review.city} · {review.datePublished}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  Verificata
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
