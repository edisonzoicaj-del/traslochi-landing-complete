import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { company, whatsappUrl } from '@/lib/company';

export default function Contatti() {
  return (
    <section id="contatti" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-[0.16em] text-secondary-500">Contatti</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold text-primary-900">Parliamo del tuo trasloco</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-text-muted">Chiamaci o scrivici su WhatsApp: ti aiutiamo a capire tempi, costi e soluzione migliore.</p>
          <div className="mt-8 space-y-4">
            <a href={`tel:${company.phone}`} className="flex items-center gap-3 font-bold text-primary-900"><Phone className="h-5 w-5 text-primary-500" /> {company.displayPhone}</a>
            <a href={whatsappUrl()} className="flex items-center gap-3 font-bold text-primary-900"><MessageCircle className="h-5 w-5 text-accent" /> WhatsApp</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-3 font-bold text-primary-900"><Mail className="h-5 w-5 text-primary-500" /> {company.email}</a>
            <p className="flex items-center gap-3 font-bold text-primary-900"><MapPin className="h-5 w-5 text-primary-500" /> {company.address}</p>
          </div>
          <div className="mt-8 rounded-2xl bg-neutral-background p-5">
            <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-extrabold text-primary-900"><Clock className="h-5 w-5 text-primary-500" /> Orari</h3>
            <table className="w-full text-sm"><tbody>
              <tr><td className="py-2 font-bold">Lun–Ven</td><td className="py-2 text-right">08:00–19:00</td></tr>
              <tr><td className="py-2 font-bold">Sabato</td><td className="py-2 text-right">08:30–13:00</td></tr>
              <tr><td className="py-2 font-bold">Domenica</td><td className="py-2 text-right">Su richiesta</td></tr>
            </tbody></table>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <iframe title="Mappa sede Traslochi Modena Bologna" src="https://www.google.com/maps?q=Modena&output=embed" className="aspect-video w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="grid gap-3 bg-primary-900 p-5 sm:grid-cols-2">
            <a href={`tel:${company.phone}`} className="rounded-full bg-white px-5 py-3 text-center font-extrabold text-primary-900">Chiama ora</a>
            <a href={whatsappUrl()} className="rounded-full bg-accent px-5 py-3 text-center font-extrabold text-white">Scrivici su WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
