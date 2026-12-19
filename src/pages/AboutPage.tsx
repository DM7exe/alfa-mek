import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  Flame,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Truck,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE, waLink } from '../data/site';
import { MOROCCAN_CITIES } from '../data/products';

/** Real company data (Telecontact / registre de commerce). */
const LEGAL = [
  {
    labelFr: 'Forme juridique',
    labelAr: 'الشكل القانوني',
    valueFr: 'SARL à associé unique (SARL AU)',
    valueAr: 'شركة ذات مسؤولية محدودة بشريك وحيد',
  },
  {
    labelFr: 'Année de création',
    labelAr: 'سنة التأسيس',
    valueFr: '2007',
    valueAr: '2007',
  },
  {
    labelFr: 'Registre de commerce',
    labelAr: 'السجل التجاري',
    valueFr: 'RC 26531 — Meknès',
    valueAr: 'RC 26531 — مكناس',
  },
  {
    labelFr: 'Identifiant commun de l’entreprise',
    labelAr: 'المعرّف الموحد للمقاولة',
    valueFr: 'ICE 000014764000042',
    valueAr: 'ICE 000014764000042',
  },
  {
    labelFr: 'Activités',
    labelAr: 'الأنشطة',
    valueFr: 'Travaux divers · Négoce général · Import-export',
    valueAr: 'أشغال متنوعة · تجارة عامة · استيراد وتصدير',
  },
];

export const AboutPage: React.FC = () => {
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';

  const services = [
    {
      icon: Store,
      titleFr: 'Vente & distribution',
      titleAr: 'البيع والتوزيع',
      textFr:
        'Extincteurs portatifs et mobiles, RIA, poteaux d’incendie, détecteurs de fumée et signalisation de sécurité.',
      textAr:
        'طفايات محمولة ومتحركة، حنفيات RIA، فوهات الحريق، كواشف الدخان ولوحات التشوير.',
    },
    {
      icon: Wrench,
      titleFr: 'Maintenance & recharge',
      titleAr: 'الصيانة وإعادة التعبئة',
      textFr:
        'Vérification annuelle, rechargement poudre / CO2 / eau et remplacement des pièces d’usure.',
      textAr:
        'فحص سنوي، إعادة تعبئة البودرة و CO2 والماء، وتغيير قطع الغيار المستهلكة.',
    },
    {
      icon: Flame,
      titleFr: 'Installation & conseil',
      titleAr: 'التركيب والاستشارة',
      textFr:
        'Choix du matériel adapté à vos locaux et accompagnement pour la mise en conformité.',
      textAr:
        'اختيار التجهيزات المناسبة لمقركم ومواكبة مطابقتها للمعايير.',
    },
    {
      icon: Truck,
      titleFr: 'Livraison au Maroc',
      titleAr: 'التوصيل داخل المغرب',
      textFr: 'Préparation des commandes à Meknès et expédition vers toutes les villes du Maroc.',
      textAr: 'تحضير الطلبات بمكناس وإرسالها إلى جميع مدن المغرب.',
    },
  ];

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* HERO */}
        <section className="bg-[#0f2342] text-white rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fe3106] text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              {isAr ? 'SARL AU — مكناس' : 'SARL AU — Meknès'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {isAr ? 'من نحن — ALFA MEK' : 'À propos d’ALFA MEK'}
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed">
              {isAr
                ? 'ALFA MEK شركة ذات مسؤولية محدودة بشريك وحيد تأسست سنة 2007 بمكناس. نبيع تجهيزات مكافحة الحرائق، نوفر الصيانة وإعادة التعبئة، ونسلّم الطلبات إلى جميع مدن المغرب.'
                : 'ALFA MEK est une SARL à associé unique créée en 2007 à Meknès. Nous vendons du matériel de sécurité incendie, nous assurons la maintenance et la recharge des extincteurs, et nous livrons partout au Maroc.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openQuoteWithSubject(isAr ? 'طلب عرض سعر — من نحن' : 'Demande de devis — À propos')
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold text-sm cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                {isAr ? 'طلب عرض سعر' : 'Demander un devis'}
              </button>
              <Link
                to="/boutique"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0f2342] hover:bg-gray-100 font-bold text-sm"
              >
                <Store className="w-4 h-4 text-[#fe3106]" />
                {isAr ? 'تصفح المنتجات' : 'Voir la boutique'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { icon: CalendarDays, value: '2007', label: isAr ? 'سنة التأسيس' : 'Créée en' },
              { icon: ShieldCheck, value: '19', label: isAr ? 'سنة من النشاط' : 'Ans d’activité' },
              {
                icon: Truck,
                value: String(MOROCCAN_CITIES.length),
                label: isAr ? 'مدينة توصيل' : 'Villes livrées',
              },
              { icon: CheckCircle2, value: 'NM', label: '21.9.013-015' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center"
              >
                <item.icon className="w-5 h-5 text-amber-300 mx-auto" />
                <div className="text-2xl font-extrabold mt-1">{item.value}</div>
                <div className="text-[11px] text-blue-100">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section>
          <h2 className="text-2xl font-extrabold text-[#141617] mb-4">
            {isAr ? 'ما نقوم به' : 'Nos domaines d’activité'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => (
              <div
                key={service.titleFr}
                className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center">
                  <service.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#141617]">{isAr ? service.titleAr : service.titleFr}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {isAr ? service.textAr : service.textFr}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* COORDONNÉES + INFOS LÉGALES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#141617]">
              {isAr ? 'معلومات الاتصال' : 'Coordonnées'}
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#fe3106] shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  7, Lot Mdarhra, Derb El Mahjoub, Zitoune
                  <br />
                  50000 Meknès — Maroc
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#fe3106] shrink-0" />
                <a href={`tel:${SITE.phone}`} dir="ltr" className="text-gray-700 hover:text-[#fe3106]">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#fe3106] shrink-0" />
                <a href={`mailto:${SITE.email}`} className="text-gray-700 hover:text-[#fe3106] break-all">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <a
              href={waLink(lang)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
            >
              {isAr ? 'واتساب — عرض سعر' : 'WhatsApp — Devis'}
            </a>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 shadow-soft p-6">
            <h2 className="text-xl font-extrabold text-[#141617] mb-4">
              {isAr ? 'المعلومات الإدارية' : 'Informations administratives'}
            </h2>
            <div className="divide-y divide-gray-100">
              {LEGAL.map((row) => (
                <div key={row.labelFr} className="py-2.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-gray-500 sm:w-52 shrink-0">
                    {isAr ? row.labelAr : row.labelFr}
                  </div>
                  <div className="text-sm text-[#141617] font-semibold">
                    {isAr ? row.valueAr : row.valueFr}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">
              {isAr
                ? 'يمكن التحقق من هذه المعلومات في السجل التجاري بمكناس.'
                : 'Ces informations figurent au registre de commerce de Meknès et peuvent être vérifiées.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
