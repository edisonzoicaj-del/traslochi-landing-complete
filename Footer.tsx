import { Facebook, Instagram, Mail, MessageCircle, Phone, Search, Truck } from 'lucide-react';
import { company, whatsappUrl } from '@/lib/company';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-heading text-xl font-extrabold"><Truck className="h-7 w-7 text-secondary-300" />Traslochi MB</div>
          <p className="mt-4 leading-7 text-white/75">Traslochi rapidi, sicuri e trasparenti a Modena, Bologna e province.</p>
          <div className="mt-5 flex gap-3">
            <a href="https://www.facebook.com/" aria-label="Facebook" className="rounded-full bg-white/10 p-3"><Facebook className="h-5 w-5" /></a>
            <a href="https://www.instagram.com/" aria-label="Instagram" className="rounded-full bg-white/10 p-3"><Instagram className="h-5 w-5" /></a>
            <a href="https://www.google.com/search?q=traslochi+modena+bologna" aria-label="Google Business" className="rounded-full bg-white/10 p-3"><Search className="h-5 w-5" /></a>
          </div>
        </div>
        <div>
          <h3 className="font-heading text-lg font-extrabold">Link utili</h3>
          <ul className="mt-4 space-y-3 text-white/75">
            <li><a href="#servizi" className="hover:text-white">Servizi</a></li>
            <li><a href="#come-funziona" className="hover:text-white">Come funziona</a></li>
            <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            <li><a href="#preventivo" className="hover:text-white">Preventivo</a></li>
            <li><a href="#contatti" className="hover:text-white">Contatti</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-extrabold">Contatti rapidi</h3>
          <div className="mt-4 space-y-3 text-white/75">
            <a href={`tel:${company.phone}`} className="flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" /> {company.displayPhone}</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" /> {company.email}</a>
            <a href={whatsappUrl()} className="flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
            <p>Lun–Ven 08:00–19:00</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-white/60">© 2026 Traslochi Modena Bologna · P.IVA {company.vat} · Privacy Policy · Cookie Policy</div>
    </footer>
  );
}
