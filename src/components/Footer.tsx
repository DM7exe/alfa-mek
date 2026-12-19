import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOROCCAN_CITIES } from '../data/products';
import { BrandLogo } from './BrandLogo';
import { SITE, waLink } from '../data/site';

export const Footer: React.FC = () => {
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';

  return (
    <>
      <footer className="bg-[#141617] text-gray-300 pt-14 pb-8 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            {/* Column 1: Contact */}
            <div className="space-y-4">
              <div className="space-y-2">
                <BrandLogo className="h-16" surface="dark" />
                <div className="text-[11px] text-amber-400 font-semibold">
                  {isAr ? SITE.tagline.ar : SITE.tagline.fr}
                </div>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#fe3106] shrink-0 mt-0.5" />
                  <span>{SITE.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#fe3106] shrink-0" />
                  <a href={`tel:${SITE.phone}`} dir="ltr" className="hover:text-white">
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a
                    href={waLink(lang)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    {isAr ? 'واتساب — عرض سعر' : 'WhatsApp — Devis'}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#fe3106] shrink-0" />
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Produits */}
            <div>
              <h3 className="text-amber-400 font-bold uppercase text-xs tracking-wider mb-4">
                {isAr ? 'المنتجات والخدمات' : 'PRODUITS & SOLUTIONS'}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/boutique?cat=poudre" className="hover:text-white transition-colors">
                    {isAr ? 'طفايات بودرة ABC' : 'Extincteurs Poudre ABC (2, 6, 9, 50 kg)'}
                  </Link>
                </li>
                <li>
                  <Link to="/boutique?cat=co2" className="hover:text-white transition-colors">
                    {isAr ? 'طفايات ثاني أكسيد الكربون CO2' : 'Extincteurs CO2 (2 kg, 5 kg)'}
                  </Link>
                </li>
                <li>
                  <Link to="/boutique?cat=eau" className="hover:text-white transition-colors">
                    {isAr ? 'طفايات الماء المرشوش' : 'Extincteurs Eau Pulvérisée + Additif'}
                  </Link>
                </li>
                <li>
                  <Link to="/boutique?cat=ria" className="hover:text-white transition-colors">
                    {isAr ? 'حنفيات الحريق المسلحة RIA' : 'Robinets d’Incendie Armés (RIA / PIA)'}
                  </Link>
                </li>
                <li>
                  <Link to="/detection-fm200" className="hover:text-white transition-colors">
                    {isAr ? 'كاشف الدخان ونظام FM-200' : 'Détection Fumée & Système FM-200'}
                  </Link>
                </li>
                <li>
                  <Link to="/maintenance" className="hover:text-white transition-colors">
                    {isAr ? 'الصيانة وإعادة التعبئة' : 'Maintenance & recharge extincteurs'}
                  </Link>
                </li>
                <li>
                  <Link to="/formations" className="hover:text-white transition-colors">
                    {isAr ? 'التكوين في السلامة' : 'Formations Sécurité Incendie & SST'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Livraison */}
            <div>
              <h3 className="text-amber-400 font-bold uppercase text-xs tracking-wider mb-4">
                {isAr ? 'التوصيل لجميع مدن المغرب' : 'LIVRAISON PARTOUT AU MAROC'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {MOROCCAN_CITIES.map((city) => (
                  <span
                    key={city}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-xs text-gray-300"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  {isAr ? 'المعايير والمراجع' : 'Normes & référentiels'}
                </div>
                <p className="text-gray-400">
                  NM 21.9.013 • NM 21.9.014 • NM 21.9.015 • EN3 • CE
                </p>
              </div>
            </div>

            {/* Column 4: Paiement & Outils */}
            <div className="space-y-4">
              <h3 className="text-amber-400 font-bold uppercase text-xs tracking-wider">
                {isAr ? 'أدوات سريعة والطلب' : 'OUTILS & COMMANDE'}
              </h3>
              <div className="space-y-2">
                <Link
                  to="/simulateur"
                  className="block w-full text-center py-2.5 px-4 rounded-lg bg-[#fe3106] hover:bg-[#e02401] text-white text-xs font-bold transition-colors"
                >
                  {isAr ? 'حاسبة احتياجات الطفايات' : 'Calculateur de Conformité'}
                </Link>
                <button
                  type="button"
                  onClick={() => openQuoteWithSubject('Demande de devis global')}
                  className="block w-full text-center py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {isAr ? 'طلب عرض سعر مفصل' : 'Demander un Devis Express'}
                </button>
              </div>
              <div>
                <p className="text-xs text-gray-400">
                  {isAr
                    ? 'طريقة الدفع والتوصيل تُتفق عليها في عرض السعر.'
                    : 'Le mode de paiement et la livraison sont convenus dans le devis.'}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 pe-0 sm:pe-28 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <div>
              © 2026 – 2027 {SITE.name}.{' '}
              {isAr ? 'جميع الحقوق محفوظة.' : 'Tous droits réservés.'}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/certifications" className="hover:text-white">
                {isAr ? 'المعايير' : 'Normes'}
              </Link>
              <Link to="/conseils" className="hover:text-white">
                {isAr ? 'نصائح السلامة' : 'Blog Sécurité'}
              </Link>
              <Link to="/faq" className="hover:text-white">
                FAQ
              </Link>
                              <Link to="/suivi" className="hover:text-white">
                {isAr ? 'تتبع الطلب' : 'Suivre ma commande'}
              </Link>
              <Link to="/contact" className="hover:text-white">
                {isAr ? 'اتصل بنا' : 'Contact'}
              </Link>
              <Link to="/cgv" className="hover:text-white">
                {isAr ? 'شروط البيع' : 'CGV'}
              </Link>
              <Link to="/mentions-legales" className="hover:text-white">
                {isAr ? 'المعلومات القانونية' : 'Mentions légales'}
              </Link>
              <Link to="/confidentialite" className="hover:text-white">
                {isAr ? 'الخصوصية' : 'Confidentialité'}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
