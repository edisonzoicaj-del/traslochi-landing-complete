'use client';

import { BadgeCheck, CalendarCheck, PackageCheck, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 500, suffix: '+', label: 'Traslochi completati', icon: PackageCheck },
  { value: 4.9, suffix: '/5', label: 'Valutazione media', icon: Star },
  { value: 10, suffix: '+', label: 'Anni di esperienza', icon: CalendarCheck },
  { value: 100, suffix: '%', label: 'Impegno garantito', icon: BadgeCheck }
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCurrent(Number((value * progress).toFixed(value % 1 ? 1 : 0)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  return <span>{current}{suffix}</span>;
}

export default function TrustBar() {
  return (
    <section className="bg-primary-900 py-8 text-white" aria-label="Numeri chiave">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl bg-white/8 p-5 text-center">
              <Icon className="mx-auto mb-3 h-7 w-7 text-secondary-300" />
              <div className="font-heading text-3xl font-extrabold"><CountUp value={stat.value} suffix={stat.suffix} /></div>
              <p className="mt-1 text-sm font-semibold text-white/80">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
