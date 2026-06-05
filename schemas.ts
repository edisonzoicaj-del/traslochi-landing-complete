import { z } from 'zod';

export const pianoOptions = ['Terra', '1°', '2°', '3°', '4°+', 'Con ascensore'] as const;

export const dimensioneOptions = [
  'Monolocale',
  'Bilocale',
  'Trilocale',
  'Quadrilocale+',
  'Ufficio piccolo',
  'Ufficio grande'
] as const;

export const preventivoSchema = z.object({
  nome: z.string().min(2, 'Inserisci nome e cognome'),
  telefono: z.string().regex(/^(\+39)?[0-9 ]{8,16}$/, 'Inserisci un numero valido'),
  email: z.string().email('Inserisci una email valida').optional().or(z.literal('')),
  cittaPartenza: z.string().min(2, 'Inserisci la città di partenza'),
  cittaDestinazione: z.string().min(2, 'Inserisci la città di destinazione'),
  pianoPartenza: z.enum(pianoOptions),
  pianoDestinazione: z.enum(pianoOptions),
  dataTrasloco: z.string().min(1, 'Seleziona una data'),
  dimensione: z.enum(dimensioneOptions),
  note: z.string().max(500, 'Massimo 500 caratteri').optional().or(z.literal('')),
  fileNames: z.array(z.string()).optional()
});

export const quickPreventivoSchema = z.object({
  nome: z.string().min(2, 'Inserisci il nome'),
  telefono: z.string().regex(/^(\+39)?[0-9 ]{8,16}$/, 'Inserisci un numero valido'),
  descrizione: z.string().min(10, 'Inserisci una breve descrizione')
});

export type PreventivoInput = z.infer<typeof preventivoSchema>;
export type QuickPreventivoInput = z.infer<typeof quickPreventivoSchema>;
