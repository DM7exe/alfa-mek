import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Compass, Home, LifeBuoy, MessageCircle, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE } from '../data/site';

export const NotFoundPage: React.FC = () => {
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';

  const links = [
    { to: '/', labelFr: 'Accueil', labelAr: 'الرئيسية', icon: <Home className="w-4 h-4" /> },
    {
      to: '/boutique',
      labelFr: 'Boutique',
      labelAr: 'المتجر',
      icon: <ShoppingBag className="w-4 h-4" />,
    },
    {
      to: '/simulateur',
      labelFr: 'Simulateur de conformité',
      labelAr: 'حاسبة الاحتياجات',
      icon: <Calculator className="w-4 h-4" />,
    },
    {
      to: '/contact',
      labelFr: 'Contact',
      labelAr: 'اتصل بنا',
      icon: <LifeBuoy className="w-4 h-4" />,
    },
  ];

  return (
    <div className="bg-[#f9f9fb] py-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-10 text-center space-y-5">
          <div className="text-6xl font-extrabold text-[#fe3106]">404</div>
          <h1 className="text-2xl font-extrabold text-[#141617]">
            {isAr ? 'هاد الصفحة ماكيناش' : 'Cette page n’existe pas'}
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            {isAr
              ? 'يمكن الرابط تبدل أو الصفحة تحيدت. تقدر ترجع للرئيسية أو تدخل للمتجر.'
              : 'Le lien a changé ou la page a été retirée. Revenez à l’accueil ou passez par la boutique.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-[#141617] hover:border-[#fe3106] hover:text-[#fe3106] transition-colors"
              >
                {link.icon}
                {isAr ? link.labelAr : link.labelFr}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => openQuoteWithSubject(isAr ? 'طلب عرض سعر' : 'Demande de devis')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold text-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              {isAr ? 'طلب عرض سعر' : 'Demander un devis'}
            </button>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm"
              dir="ltr"
            >
              {SITE.phoneDisplay}
            </a>
          </div>

          <p className="inline-flex items-center justify-center gap-1.5 text-xs text-gray-400">
            <Compass className="w-3.5 h-3.5" />
            {isAr ? `ALFA MEK — ${SITE.address}` : `${SITE.name} — ${SITE.address}`}
          </p>
        </div>
      </div>
    </div>
  );
};
