import { track } from '@vercel/analytics';

export const analytics = {
  preventivoSubmit: () => track('preventivo_submit'),
  whatsappClick: () => track('whatsapp_click'),
  phoneClick: () => track('phone_click'),
  heroCtaClick: () => track('hero_cta_click'),
  faqOpen: (question: string) => track('faq_open', { question })
};
