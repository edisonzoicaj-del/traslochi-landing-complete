import { BadgeEuro, ClipboardCheck, Headphones, MapPin, ReceiptText, ShieldCheck, Timer, Users } from 'lucide-react';

const reasons = [
  { title: 'Risposta rapida', text: 'Ti ricontattiamo entro 2 ore lavorative per capire esigenze, date e priorità.', icon: Timer },
  { title: 'Merce protetta', text: 'Imballaggi, coperte, film e procedure pensate per ridurre rischi e danni.', icon: ShieldCheck },
  { title: 'Preventivo trasparente', text: 'Ricevi una stima chiara, senza costi nascosti o sorprese a fine servizio.', icon: ReceiptText },
  { title: 'Squadra esperta', text: 'Operatori organizzati, puntuali e abituati a gestire case, uffici e piani alti.', icon: Users },
  { title: 'Copertura locale', text: 'Conosciamo accessi, ZTL, vie strette e logistica delle città emiliane.', icon: MapPin },
  { title: 'Prezzo corretto', text: 'Ottimizziamo mezzi, tempi e persone per offrirti una soluzione proporzionata.', icon: BadgeEuro },
  { title: 'Assistenza continua', text: 'Hai sempre un riferimento prima, durante e dopo il trasloco.', icon: Headphones },
  { title: 'Processo ordinato', text: 'Pianificazione, conferma e check finale per non lasciare nulla al caso.', icon: ClipboardCheck }
];

export default function PercheSceglierci() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <p className="font-bold uppercase tracking-[0.16em] text-secondary-500">Perché sceglierci</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-primary-900">Affidabilità locale, metodo professionale, zero stress</h2>
          <p className="mt-5 text-lg leading-8 text-neutral-text-muted">Un trasloco non è solo trasporto: è coordinamento, protezione e rispetto dei tuoi tempi.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} className="relative overflow-hidden rounded-2xl border border-neutral-border bg-neutral-background p-6">
                <span className="absolute right-4 top-0 font-heading text-7xl font-extrabold text-primary-500/10">{index + 1}</span>
                <Icon className="relative z-10 mb-4 h-7 w-7 text-primary-500" />
                <h3 className="relative z-10 font-heading text-lg font-extrabold text-primary-900">{reason.title}</h3>
                <p className="relative z-10 mt-2 text-sm leading-6 text-neutral-text-muted">{reason.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
