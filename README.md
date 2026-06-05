# Traslochi Landing — Next.js + Vercel

Progetto production-ready per landing page traslochi Modena/Bologna.

## Requisiti

- Node.js 20+
- Account Vercel
- Account Resend per invio email
- CallMeBot API key opzionale per notifica WhatsApp

## Avvio locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

## Deploy Vercel

1. Crea repository GitHub.
2. Carica tutti i file.
3. Importa il repository in Vercel.
4. Framework preset: Next.js.
5. Node.js: 20+.
6. Region: fra1.
7. Inserisci le variabili ambiente da `.env.example`.
8. Deploy.

## Variabili obbligatorie per form

```bash
RESEND_API_KEY=
RESEND_FROM_EMAIL=
RESEND_TO_EMAIL=
WHATSAPP_NUMBER=
CALLMEBOT_API_KEY=
NEXT_PUBLIC_SITE_URL=
```

## Note

Le immagini in `public/images` sono asset placeholder generati localmente. Sostituiscile con foto professionali prima della pubblicazione definitiva.
