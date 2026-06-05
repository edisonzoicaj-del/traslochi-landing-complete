'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, UploadCloud } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { dimensioneOptions, pianoOptions, preventivoSchema, quickPreventivoSchema, type PreventivoInput, type QuickPreventivoInput } from '@/lib/schemas';
import { analytics } from '@/lib/analytics';

const defaultValues: PreventivoInput = {
  nome: '',
  telefono: '',
  email: '',
  cittaPartenza: '',
  cittaDestinazione: '',
  pianoPartenza: 'Terra',
  pianoDestinazione: 'Terra',
  dataTrasloco: '',
  dimensione: 'Bilocale',
  note: '',
  fileNames: []
};

export default function FormPreventivo() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [files, setFiles] = useState<File[]>([]);

  const minDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toISOString().split('T')[0] ?? '';
  }, []);

  const form = useForm<PreventivoInput>({ resolver: zodResolver(preventivoSchema), defaultValues, mode: 'onBlur' });
  const quickForm = useForm<QuickPreventivoInput>({ resolver: zodResolver(quickPreventivoSchema), defaultValues: { nome: '', telefono: '', descrizione: '' }, mode: 'onBlur' });

  const noteLength = form.watch('note')?.length ?? 0;

  const submitPayload = async (data: PreventivoInput) => {
    setStatus('idle');
    const response = await fetch('/api/preventivo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, fileNames: files.map((file) => file.name) })
    });
    if (response.ok) {
      analytics.preventivoSubmit();
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  const onQuickSubmit = async (data: QuickPreventivoInput) => {
    await submitPayload({
      nome: data.nome,
      telefono: data.telefono,
      email: '',
      cittaPartenza: 'Da definire',
      cittaDestinazione: 'Da definire',
      pianoPartenza: 'Terra',
      pianoDestinazione: 'Terra',
      dataTrasloco: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] ?? '',
      dimensione: 'Bilocale',
      note: data.descrizione,
      fileNames: []
    });
  };

  const onFiles = (selected: FileList | null) => {
    if (!selected) return;
    const valid = Array.from(selected).filter((file) => file.size <= 5 * 1024 * 1024).slice(0, 5);
    setFiles(valid);
  };

  const inputClass = 'mt-2 w-full rounded-xl border border-neutral-border bg-white px-4 py-3 text-neutral-text outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100';
  const errorClass = 'mt-2 text-sm font-semibold text-error';

  return (
    <section id="preventivo" className="bg-neutral-background py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-xl md:p-10">
          <div className="mb-8 text-center">
            <p className="font-bold uppercase tracking-[0.16em] text-primary-500">Preventivo gratuito</p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold text-primary-900">Raccontaci il tuo trasloco</h2>
            <p className="mt-3 text-neutral-text-muted">Ti richiamiamo entro 2 ore con una prima valutazione chiara.</p>
          </div>

          <form onSubmit={quickForm.handleSubmit(onQuickSubmit)} noValidate className="mb-8 grid gap-4 rounded-2xl bg-primary-100 p-5 md:hidden">
            <h3 className="font-heading text-xl font-extrabold text-primary-900">Richiesta rapida mobile</h3>
            <label className="block">
              <span className="font-bold">Nome *</span>
              <input {...quickForm.register('nome')} className={inputClass} aria-required="true" aria-label="Nome" />
              {quickForm.formState.errors.nome && <p role="alert" className={errorClass}>{quickForm.formState.errors.nome.message}</p>}
            </label>
            <label className="block">
              <span className="font-bold">Telefono/WhatsApp *</span>
              <input {...quickForm.register('telefono')} type="tel" className={inputClass} aria-required="true" aria-label="Telefono WhatsApp" />
              {quickForm.formState.errors.telefono && <p role="alert" className={errorClass}>{quickForm.formState.errors.telefono.message}</p>}
            </label>
            <label className="block">
              <span className="font-bold">Breve descrizione *</span>
              <textarea {...quickForm.register('descrizione')} rows={3} placeholder="Es: bilocale Modena centro → Bologna, 15 giugno" className={inputClass} aria-required="true" aria-label="Breve descrizione" />
              {quickForm.formState.errors.descrizione && <p role="alert" className={errorClass}>{quickForm.formState.errors.descrizione.message}</p>}
            </label>
            <button type="submit" disabled={quickForm.formState.isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-4 font-extrabold text-white shadow-brand disabled:opacity-70">
              {quickForm.formState.isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
              Invia e ti richiamiamo entro 1 ora
            </button>
          </form>

          <form onSubmit={form.handleSubmit(submitPayload)} noValidate className="hidden gap-5 md:grid md:grid-cols-2">
            <label className="block">
              <span className="font-bold">Nome e Cognome *</span>
              <input {...form.register('nome')} className={inputClass} aria-invalid={!!form.formState.errors.nome} aria-required="true" aria-label="Nome e Cognome" />
              {form.formState.errors.nome && <p role="alert" className={errorClass}>{form.formState.errors.nome.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Telefono/WhatsApp *</span>
              <input {...form.register('telefono')} type="tel" className={inputClass} aria-invalid={!!form.formState.errors.telefono} aria-required="true" aria-describedby="telefono-helper" aria-label="Telefono o WhatsApp" />
              <p id="telefono-helper" className="mt-2 text-sm text-neutral-text-muted">Ti contatteremo entro 2 ore</p>
              {form.formState.errors.telefono && <p role="alert" className={errorClass}>{form.formState.errors.telefono.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Email</span>
              <input {...form.register('email')} type="email" className={inputClass} aria-label="Email" />
              <p className="mt-2 text-sm text-neutral-text-muted">Per inviarti il preventivo scritto</p>
              {form.formState.errors.email && <p role="alert" className={errorClass}>{form.formState.errors.email.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Città di partenza *</span>
              <input {...form.register('cittaPartenza')} autoComplete="address-level2" className={inputClass} aria-required="true" aria-label="Città di partenza" />
              {form.formState.errors.cittaPartenza && <p role="alert" className={errorClass}>{form.formState.errors.cittaPartenza.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Città di destinazione *</span>
              <input {...form.register('cittaDestinazione')} className={inputClass} aria-required="true" aria-label="Città di destinazione" />
              {form.formState.errors.cittaDestinazione && <p role="alert" className={errorClass}>{form.formState.errors.cittaDestinazione.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Piano partenza *</span>
              <select {...form.register('pianoPartenza')} className={inputClass} aria-label="Piano partenza">{pianoOptions.map((option) => <option key={option}>{option}</option>)}</select>
            </label>

            <label className="block">
              <span className="font-bold">Piano destinazione *</span>
              <select {...form.register('pianoDestinazione')} className={inputClass} aria-label="Piano destinazione">{pianoOptions.map((option) => <option key={option}>{option}</option>)}</select>
            </label>

            <label className="block">
              <span className="font-bold">Data desiderata trasloco *</span>
              <input {...form.register('dataTrasloco')} type="date" min={minDate} className={inputClass} aria-label="Data desiderata trasloco" />
              {form.formState.errors.dataTrasloco && <p role="alert" className={errorClass}>{form.formState.errors.dataTrasloco.message}</p>}
            </label>

            <label className="block">
              <span className="font-bold">Dimensione trasloco *</span>
              <select {...form.register('dimensione')} className={inputClass} aria-label="Dimensione trasloco">{dimensioneOptions.map((option) => <option key={option}>{option}</option>)}</select>
            </label>

            <label className="block md:col-span-2">
              <span className="font-bold">Note aggiuntive</span>
              <textarea {...form.register('note')} maxLength={500} rows={5} className={inputClass} aria-label="Note aggiuntive" />
              <p className="mt-2 text-right text-sm text-neutral-text-muted">{noteLength}/500</p>
            </label>

            <div className="md:col-span-2">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-border bg-neutral-background p-8 text-center">
                <UploadCloud className="mb-3 h-9 w-9 text-primary-500" />
                <span className="font-bold">Carica foto opzionali</span>
                <span className="mt-1 text-sm text-neutral-text-muted">Massimo 5 file, 5MB ciascuno</span>
                <input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => onFiles(event.target.files)} aria-label="Carica foto" />
              </label>
              {files.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{files.map((file) => <span key={file.name} className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">{file.name}</span>)}</div>}
            </div>

            <p className="text-sm leading-6 text-neutral-text-muted md:col-span-2">Inviando il modulo autorizzi il trattamento dei dati per ricevere il preventivo richiesto. I dati non saranno ceduti a terzi.</p>

            <button type="submit" disabled={form.formState.isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-4 font-extrabold text-white shadow-brand hover:bg-primary-700 disabled:opacity-70 md:col-span-2">
              {form.formState.isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
              Invia richiesta preventivo
            </button>
          </form>

          <div className="mt-5" aria-live="polite">
            {status === 'success' && <p className="flex items-center gap-2 rounded-xl bg-green-50 p-4 font-bold text-success"><CheckCircle2 className="h-5 w-5" />Richiesta inviata. Ti contatteremo entro 2 ore.</p>}
            {status === 'error' && <p className="flex items-center gap-2 rounded-xl bg-red-50 p-4 font-bold text-error"><AlertCircle className="h-5 w-5" />Invio non riuscito. Riprova o scrivici su WhatsApp.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
