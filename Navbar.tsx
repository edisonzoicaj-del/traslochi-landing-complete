'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, Truck, X } from 'lucide-react';
import { company } from '@/lib/company';
import { analytics } from '@/lib/analytics';

const links = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#come-funziona', label: 'Come funziona' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contatti', label: 'Contatti' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToPreventivo = () => {
    setOpen(false);
    document.querySelector('#preventivo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed left-0 top-0 z-50 w-full transition-all ${isScrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white/80 backdrop-blur'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-heading text-lg font-extrabold text-primary-900">
          <Truck className="h-7 w-7 text-primary-500" aria-hidden="true" />
          Traslochi MB
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-neutral-text-muted hover:text-primary-700">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${company.phone}`} onClick={analytics.phoneClick} className="inline-flex items-center gap-2 rounded-full border border-neutral-border px-4 py-2 text-sm font-bold text-primary-900" aria-label={`Chiama ${company.displayPhone}`}>
            <Phone className="h-4 w-4" />
            {company.displayPhone}
          </a>
          <button type="button" onClick={goToPreventivo} className="rounded-full bg-primary-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-brand hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-300">
            Preventivo Gratuito
          </button>
        </div>

        <button type="button" onClick={() => setOpen(true)} className="rounded-full p-2 text-primary-900 lg:hidden" aria-label="Apri menu">
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-primary-900/40 lg:hidden">
          <div className="ml-auto h-full w-80 max-w-[88vw] bg-white p-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-heading text-lg font-extrabold">Menu</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Chiudi menu">
                <X className="h-7 w-7" />
              </button>
            </div>
            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-base font-bold text-primary-900">
                  {link.label}
                </a>
              ))}
              <a href={`tel:${company.phone}`} onClick={analytics.phoneClick} className="rounded-xl border border-neutral-border px-4 py-3 font-bold">
                Chiama ora
              </a>
              <button type="button" onClick={goToPreventivo} className="rounded-xl bg-primary-500 px-4 py-3 font-extrabold text-white">
                Preventivo Gratuito
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
