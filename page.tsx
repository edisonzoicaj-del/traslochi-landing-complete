import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Servizi from '@/components/Servizi';
import PercheSceglierci from '@/components/PercheSceglierci';
import ComeFunziona from '@/components/ComeFunziona';
import Recensioni from '@/components/Recensioni';
import FormPreventivo from '@/components/FormPreventivo';
import AreeServite from '@/components/AreeServite';
import FAQ from '@/components/FAQ';
import Contatti from '@/components/Contatti';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Servizi />
        <PercheSceglierci />
        <ComeFunziona />
        <Suspense fallback={<div className="py-16 text-center">Caricamento recensioni...</div>}>
          <Recensioni />
        </Suspense>
        <FormPreventivo />
        <AreeServite />
        <FAQ />
        <Contatti />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
