import Image from 'next/image';
import { MapPin, Navigation } from 'lucide-react';

const cities = ['Modena', 'Bologna', 'Reggio Emilia', 'Ferrara', 'Parma'];

export default function AreeServite() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-[0.16em] text-primary-500">Aree servite</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold text-primary-900">Traslochi in tutta l’Emilia-Romagna</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-text-muted">Operiamo in tutto il territorio emiliano-romagnolo. Contattaci per verificare la tua zona.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((city) => <span key={city} className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 font-bold text-primary-700"><MapPin className="h-4 w-4" />{city} e provincia</span>)}
          </div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-neutral-muted shadow-lg">
          <Image src="/images/mappa-emilia.jpg" alt="Mappa aree servite Modena Bologna Reggio Emilia Ferrara Parma" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 p-4 shadow-md">
            <Navigation className="mb-2 h-5 w-5 text-primary-500" />
            <p className="text-sm font-bold text-primary-900">Copertura locale rapida</p>
          </div>
        </div>
      </div>
    </section>
  );
}
