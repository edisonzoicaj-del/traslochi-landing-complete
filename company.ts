export const company = {
  name: process.env.COMPANY_NAME ?? 'Traslochi Modena Bologna',
  phone: process.env.COMPANY_PHONE ?? '+390591234567',
  displayPhone: '059 1234567',
  whatsapp: process.env.WHATSAPP_NUMBER ?? '393331234567',
  email: process.env.COMPANY_EMAIL ?? 'info@traslochimodenabologna.it',
  address: process.env.COMPANY_ADDRESS ?? 'Via Emilia Centro 1, 41121 Modena MO',
  vat: process.env.COMPANY_VAT ?? 'IT00000000000'
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.traslochimodenabologna.it';

export function whatsappUrl(message = 'Ciao, vorrei un preventivo per il mio trasloco'): string {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}
