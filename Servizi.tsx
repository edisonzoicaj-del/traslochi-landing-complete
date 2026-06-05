'use client';

import { ArrowUpDown, Building2, GlassWater, Home, Package, Trash2, Warehouse, Wrench } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const services = [
  { title: 'Traslochi Residenziali', description: 'Gestiamo il tuo trasloco di casa con cura, ordine e tempi chiari.', icon: Home },
  { title: 'Traslochi Aziendali', description: 'Riduciamo i fermi operativi con pianificazione precisa e trasporto coordinato.', icon: Building2 },
  { title: 'Imballaggio Professionale', description: 'Proteggiamo mobili, vetri, quadri e oggetti delicati con materiali adeguati.', icon: Package },
  { title: 'Montaggio/Smontaggio Mobili', description: 'Smontiamo, trasportiamo e rimontiamo i tuoi arredi senza stress.', icon: Wrench },
  { title: 'Trasporto Oggetti Fragili', description: 'Usiamo protezioni dedicate per cristalli, strumenti, opere e oggetti di valore.', icon: GlassWater },
  { title: 'Deposito e Stoccaggio', description: 'Soluzioni temporanee sicure quando casa o ufficio non sono ancora pronti.', icon: Warehouse },
  { title: 'Traslochi Piano Alto', description: 'Scale, montacarichi e attrezzature per piani alti e accessi complessi.', icon: ArrowUpDown },
  { title: 'Sgombero Appartamenti', description: 'Liberiamo cantine, garage e appartamenti con servizio rapido e ordinato.', icon: Trash2 }
];

function RevealCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setVisible(true);
    }, { threshold: 0.18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>{children}</div>;
}

export default function Servizi() {
  return (
    <section id="servizi" className="bg-neutral-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.16em] text-primary-500">Servizi</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-primary-900">Tutto ciò che serve per un trasloco senza pensieri</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-text-muted">Dalla prima scatola al rimontaggio finale, coordiniamo ogni fase con metodo.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <RevealCard key={service.title}>
                <article className="h-full rounded-2xl bg-white p-6 shadow-md transition hover:scale-[1.02] hover:shadow-brand">
                  <div className="mb-5 inline-flex rounded-2xl bg-primary-100 p-3 text-primary-700"><Icon className="h-7 w-7" /></div>
                  <h3 className="font-heading text-xl font-extrabold text-primary-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-neutral-text-muted">{service.description}</p>
                </article>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
