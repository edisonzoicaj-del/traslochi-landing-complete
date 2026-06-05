import { FileText, SearchCheck, Truck } from 'lucide-react';

const steps = [
  { title: 'Richiedi il preventivo', text: 'Compila il form oppure scrivici su WhatsApp. Bastano pochi dettagli per iniziare.', icon: FileText },
  { title: 'Sopralluogo e conferma', text: 'Valutiamo volumi, accessi, piani e data. La chiamata o visita è gratuita.', icon: SearchCheck },
  { title: 'Trasloco completato', text: 'La squadra arriva puntuale, protegge la merce e completa il lavoro senza stress.', icon: Truck }
];

export default function ComeFunziona() {
  return (
    <section id="come-funziona" className="bg-primary-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.16em] text-primary-500">Come funziona</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-primary-900">Tre passaggi, tutto sotto controllo</h2>
        </div>
        <div className="relative mt-14 grid gap-8 lg:grid-cols-3">
          <div className="absolute left-1/2 top-16 hidden h-1 w-2/3 -translate-x-1/2 rounded-full bg-primary-300 lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="relative rounded-2xl bg-white p-8 text-center shadow-md">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 text-white shadow-brand"><Icon className="h-8 w-8" /></div>
                <span className="mb-3 inline-flex rounded-full bg-secondary-100 px-3 py-1 text-sm font-extrabold text-secondary-700">Step {index + 1}</span>
                <h3 className="font-heading text-2xl font-extrabold text-primary-900">{step.title}</h3>
                <p className="mt-3 leading-7 text-neutral-text-muted">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
