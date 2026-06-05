import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Inter, Manrope } from 'next/font/google';
import { breadcrumbJsonLd, faqJsonLd, localBusinessJsonLd } from '@/lib/seo';
import { siteUrl } from '@/lib/company';
import './globals.css';

const heading = Manrope({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Traslochi Modena Bologna | Preventivo Gratuito in 2 ore',
    template: '%s | Traslochi Modena Bologna'
  },
  description: 'Traslochi rapidi e sicuri a Modena, Bologna e province. Preventivo gratuito, trasparente e risposta entro 2 ore.',
  keywords: ['traslochi Modena', 'traslochi Bologna', 'preventivo trasloco gratuito', 'traslochi Emilia Romagna', 'trasloco aziendale Bologna', 'trasloco casa Modena'],
  authors: [{ name: 'Traslochi Modena Bologna' }],
  creator: 'Traslochi Modena Bologna',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Traslochi Modena Bologna | Preventivo Gratuito in 2 ore',
    description: 'Servizio professionale di traslochi per case e aziende in Emilia-Romagna.',
    url: siteUrl,
    siteName: 'Traslochi Modena Bologna',
    locale: 'it_IT',
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Traslochi Modena Bologna' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Traslochi Modena Bologna',
    description: 'Preventivo gratuito, trasparente e risposta entro 2 ore.',
    images: ['/images/og-image.jpg']
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B1F3A'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${heading.variable} ${body.variable}`}>
      <body>
        <Script id="local-business-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
        <Script id="faq-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <Script id="breadcrumb-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
