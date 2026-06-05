'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { whatsappUrl } from '@/lib/company';
import { analytics } from '@/lib/analytics';

export default function Hero() {
  const scrollToForm = () => {
    analytics.heroCtaClick();
    document.querySelector('#preventivo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[760px] overflow-hidden pt-24 text-white">
      <Image src="/images/hero-traslochi.jpg" alt="Team professionale di traslochi con furgone e scatole" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/80 to-primary-900/30" />

      <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.16 } } }} className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-4 lg:px-8">
        <div className="max-w-3xl">
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur">
            <Clock className="h-4 w-4 text-secondary-300" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-300" />
            </span>
            Disponibili oggi
          </motion.div>

          <motion.h1 variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }} className="font-heading text-5xl font-extrabold leading-[1.04] tracking-[-0.04em] md:text-7xl">
            Traslochi rapidi e sicuri a Modena e Bologna
          </motion.h1>

          <motion.p variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="mt-6 max-w-2xl text-lg leading-8 text-white/88 md:text-xl">
            Preventivo gratuito, prezzo chiaro e risposta entro 2 ore.
          </motion.p>

          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="mt-5 flex flex-wrap items-center gap-4 text-sm font-bold text-white/90">
            <span className="inline-flex items-center gap-1"><Star className="h-5 w-5 fill-secondary-300 text-secondary-300" /> 4.9/5 recensioni</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-5 w-5 text-secondary-300" /> 500+ traslochi completati</span>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={scrollToForm} aria-label="Richiedi preventivo gratuito" className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary-500 px-7 py-4 font-extrabold text-white shadow-xl hover:bg-secondary-700 focus:outline-none focus:ring-4 focus:ring-secondary-300">
              Richiedi Preventivo Gratuito
              <ArrowRight className="h-5 w-5" />
            </button>
            <a href={whatsappUrl()} onClick={analytics.whatsappClick} aria-label="Scrivici su WhatsApp" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-extrabold text-white shadow-xl hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-green-200">
              <MessageCircle className="h-5 w-5" />
              Scrivici su WhatsApp
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
