'use client';

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { whatsappUrl } from '@/lib/company';
import { analytics } from '@/lib/analytics';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      onClick={analytics.whatsappClick}
      aria-label="Contattaci su WhatsApp"
      className={`group fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white shadow-xl transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
      <MessageCircle className="relative h-8 w-8" />
      <span className="pointer-events-none absolute right-20 hidden whitespace-nowrap rounded-full bg-primary-900 px-4 py-2 text-sm font-bold text-white opacity-0 transition group-hover:opacity-100 md:block">
        Scrivici ora!
      </span>
    </a>
  );
}
