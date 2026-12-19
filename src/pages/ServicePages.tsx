import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE } from '../data/site';
import {
  BLOG_ARTICLES,
  FAQ_ITEMS,
  MAINTENANCE_SCHEDULE,
  TRAINING_COURSES,
} from '../data/services';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { fetchBlogPosts, formatBlogDate, type CmsBlogPostSummary } from '../data/blog';

/* 1. MAINTENANCE PAGE */
export const MaintenancePage: React.FC = () => {
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';
  const [extCount, setExtCount] = useState(10);
  const [riaCount, setRiaCount] = useState(1);

  const estimatedAnnualHT = extCount * 45 + riaCount * 350;

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div className="bg-[#0f2342] text-white rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fe3106] text-xs font-bold">
              <Wrench className="w-3.5 h-3.5" />
              Norme NM 21.9.015
            </span>
            <h1 className="text-3xl font-extrabold">
              {isAr
                ? 'صيانة وإعادة تعبئة طفايات الحريق وحنفيات RIA'
                : 'Maintenance, Vérification & Recharge d’Extincteurs au Maroc'}
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed">
              Assurez la validité de votre attestation d’assurance et votre conformité lors des inspections de la Protection Civile grâce à nos contrats de maintenance préventive.
            </p>
            <button
              type="button"
              onClick={() =>
                openQuoteWithSubject(
                  `Contrat Maintenance Annuel (${extCount} extincteurs, ${riaCount} RIA)`
                )
              }
              className="px-6 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold text-sm cursor-pointer"
            >
              {isAr ? 'اطلب عقد صيانة سنوي' : 'Demander un contrat de maintenance'}
            </button>
          </div>

          <div className="lg:col-span-5 bg-white text-[#141617] rounded-2xl p-6 space-y-4">
            <h2 className="font-extrabold text-base">Estimateur Contrat Annuel (HT)</h2>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Nombre d’extincteurs</span>
                <span className="text-[#fe3106]">{extCount} unités</span>
              </div>
              <input
                type="range"
                min={2}
                max={100}
                value={extCount}
                onChange={(e) => setExtCount(Number(e.target.value))}
                className="w-full accent-[#fe3106]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Nombre de R.I.A</span>
                <span className="text-[#fe3106]">{riaCount} unités</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                value={riaCount}
                onChange={(e) => setRiaCount(Number(e.target.value))}
                className="w-full accent-[#fe3106]"
              />
            </div>
            <div className="p-3 rounded-xl bg-[#f9f9fb] border border-gray-200 flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-600">Forfait annuel estimé :</span>
              <span className="text-xl font-extrabold text-[#fe3106]">
                {estimatedAnnualHT.toLocaleString('fr-MA')} MAD HT
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MAINTENANCE_SCHEDULE.map((step) => (
            <div key={step.period} className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#fe3106]">
                <Clock className="w-4 h-4" />
                <span>{isAr ? step.periodAr : step.period}</span>
              </div>
              <h3 className="font-bold text-lg text-[#141617]">{isAr ? step.titleAr : step.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isAr ? step.detailsAr : step.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 2. FORMATIONS PAGE */
export const FormationsPage: React.FC = () => {
  const { lang, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="bg-white rounded-3xl border border-gray-200 p-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#fe3106]">
            <GraduationCap className="w-4 h-4" />
            Formations Intra-Entreprise Maroc
          </span>
          <h1 className="text-3xl font-extrabold text-[#141617] mt-1">
            {isAr
              ? 'التكوين في السلامة من الحرائق والإسعافات الأولية'
              : 'Formations Sécurité Incendie, Évacuation, EPI & S.S.T'}
          </h1>
          <p className="text-sm text-gray-600 mt-2 max-w-3xl">
            Nos formateurs interviennent directement sur votre site à Meknès, Rabat, Tanger, Marrakech et partout au Maroc avec unité mobile feu réel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAINING_COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0f2342] font-bold">
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-gray-500 font-semibold">
                    <Users className="w-3.5 h-3.5" /> Max {course.maxParticipants} personnes
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-[#141617]">
                  {isAr ? course.titleAr : course.title}
                </h2>
                <p className="text-xs text-gray-500">
                  <strong>Public :</strong> {isAr ? course.audienceAr : course.audience}
                </p>
                <ul className="space-y-1.5 text-sm text-gray-700 pt-1">
                  {(isAr ? course.objectivesAr : course.objectives).map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] text-gray-500">Tarif groupe intra-entreprise</div>
                  <div className="text-lg font-extrabold text-[#fe3106]">
                    {course.pricePerGroupHT.toLocaleString('fr-MA')} MAD HT
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteWithSubject(`Inscription Formation : ${course.title}`)}
                  className="px-4 py-2.5 rounded-xl bg-[#0f2342] hover:bg-[#fe3106] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {isAr ? 'احجز دورة تكوينية' : 'Planifier une session'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 3. DETECTION & FM-200 PAGE */
export const DetectionFm200Page: React.FC = () => {
  const { openQuoteWithSubject } = useApp();
  const detectionProducts = PRODUCTS.filter((p) => p.category === 'detection');

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div
          id="fm200"
          className="bg-gradient-to-br from-[#141617] to-[#0f2342] text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fe3106] text-xs font-bold">
              <Flame className="w-3.5 h-3.5" />
              Détection Incendie & Extinction Gaz Propre FM-200
            </span>
            <h1 className="text-3xl font-extrabold">
              Protection des Salles Serveurs, Data Centers & TGBT
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
              Du détecteur autonome optique EN14604 aux systèmes d’extinction automatique par gaz propre HFC-227ea (FM-200) déclenchés en moins de 10 secondes sans résidu ni coupure d’activité.
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-sm">
              <div>
                <div className="text-2xl font-extrabold text-[#fe3106]">90+</div>
                <div className="text-xs text-gray-400">Projets livrés au Maroc</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-400">&lt; 10s</div>
                <div className="text-xs text-gray-400">Temps d’extinction FM-200</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-amber-400">NFPA 2001</div>
                <div className="text-xs text-gray-400">Conformité internationale</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <button
              type="button"
              onClick={() => openQuoteWithSubject('Étude Technique Système FM-200 / Détection')}
              className="w-full py-4 px-6 rounded-2xl bg-[#fe3106] hover:bg-[#e02401] font-extrabold text-sm cursor-pointer"
            >
              Demander une étude technique sur site
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {detectionProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

/* 4. CERTIFICATIONS PAGE */
export const CertificationsPage: React.FC = () => (
  <div className="bg-[#f9f9fb] py-10 min-h-screen">
    <div className="max-w-5xl mx-auto px-4 space-y-8">
      <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-3">
        <span className="text-xs font-extrabold uppercase text-[#fe3106]">Qualité & Agréments</span>
        <h1 className="text-3xl font-extrabold text-[#141617]">
          Normes NM, EN3 & CE
        </h1>
        <p className="text-sm text-gray-600">
          Chaque équipement est fourni avec sa fiche technique et la référence de la norme appliquée.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            code: 'NM',
            title: 'Normes Marocaines NM 21.9.013 à 015',
            ref: 'Marquage NM 21.9.013 à 015',
            desc: 'Couvre la fabrication, les essais d’extinction, la pression de service et la maintenance périodique des extincteurs portatifs et mobiles.',
          },
          {
            code: 'NF EN3',
            title: 'Norme EN3',
            ref: 'Essais foyer-type A / B',
            desc: 'Les extincteurs portatifs sont testés selon la norme européenne EN3 et la tenue mécanique des corps sous pression.',
          },
          {
            code: 'CE / PED',
            title: 'Conformité Européenne 2014/68/UE',
            ref: 'Équipements Sous Pression',
            desc: 'Validation complète de la sécurité des réservoirs acier/aluminium, vannes et soupapes.',
          },
        ].map((c) => (
          <div key={c.code} className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0f2342] text-white font-extrabold flex items-center justify-center text-xs">
              {c.code}
            </div>
            <h2 className="font-bold text-lg text-[#141617]">{c.title}</h2>
            <div className="text-xs font-bold text-[#fe3106]">{c.ref}</div>
            <p className="text-xs text-gray-600 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* 5. FAQ PAGE */
export const FaqPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-8">
          <h1 className="text-3xl font-extrabold text-[#141617]">
            {isAr ? 'الأسئلة الشائعة (FAQ)' : 'Foire aux Questions (FAQ)'}
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Réglementation marocaine, choix d’extincteur, livraison et maintenance.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full px-6 py-4 text-start flex items-center justify-between gap-4 font-bold text-[#141617] cursor-pointer"
                >
                  <span>{isAr ? item.questionAr : item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#fe3106] transition-transform shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {isAr ? item.answerAr : item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* 6. BLOG / CONSEILS PAGE */
export const BlogPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [posts, setPosts] = useState<CmsBlogPostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let alive = true;
    fetchBlogPosts()
      .then((result) => {
        if (alive) setPosts(result.posts);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
    );
  }, [posts, query]);

  const hasCmsPosts = posts.length > 0;

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase text-[#fe3106]">Guides & Normes Maroc</span>
            <h1 className="text-3xl font-extrabold text-[#141617] mt-1">
              {isAr ? 'نصائح ومقالات السلامة من الحرائق' : 'Conseils Sécurité Incendie au Maroc'}
            </h1>
          </div>
          {hasCmsPosts && (
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في المقالات...' : 'Rechercher un article...'}
                className="w-full ps-10 pe-9 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-[#fe3106] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-[#fe3106] animate-spin" />
          </div>
        ) : hasCmsPosts ? (
          filteredPosts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center text-gray-600 font-semibold">
              {isAr ? 'لا توجد مقالات مطابقة.' : 'Aucun article ne correspond à votre recherche.'}
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden flex flex-col"
              >
                {post.cover && (
                  <Link to={`/conseils/${post.slug}`} className="block">
                    <img
                      src={post.cover}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-48 object-cover"
                    />
                  </Link>
                )}
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {post.tag && (
                      <span className="px-2.5 py-1 rounded-full bg-[#fff2ef] text-[#fe3106] font-bold">
                        {post.tag}
                      </span>
                    )}
                    {post.date && (
                      <span className="text-gray-500">{formatBlogDate(post.date)}</span>
                    )}
                    {post.readTime && <span className="text-gray-400">• {post.readTime}</span>}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#141617]">
                    <Link to={`/conseils/${post.slug}`} className="hover:text-[#fe3106]">
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt && (
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{post.excerpt}</p>
                  )}
                  <Link
                    to={`/conseils/${post.slug}`}
                    className="inline-flex items-center text-sm font-bold text-[#fe3106] pt-2"
                  >
                    {isAr ? 'اقرأ المقال ←' : 'Lire l’article →'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          )
        ) : (
          <div className="space-y-6">
            {BLOG_ARTICLES.map((art) => (
              <article key={art.id} className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-[#fff2ef] text-[#fe3106] font-bold">
                    {art.tag}
                  </span>
                  <span className="text-gray-500">{art.date}</span>
                  <span className="text-gray-400">• {art.readTime}</span>
                </div>
                <h2 className="text-xl font-extrabold text-[#141617]">
                  {isAr ? art.titleAr : art.title}
                </h2>
                <p className="text-sm font-medium text-gray-700">
                  {isAr ? art.excerptAr : art.excerpt}
                </p>
                <div className="space-y-2 text-sm text-gray-600 pt-2 border-t border-gray-100">
                  {art.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* 7. CONTACT PAGE */
export const ContactPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-[#0f2342] text-white rounded-3xl p-8 space-y-6">
          <h1 className="text-2xl font-extrabold">
            {isAr ? 'اتصل بنا — مكناس والمغرب' : `Contactez ${SITE.name}`}
          </h1>
          <p className="text-sm text-blue-100">
            Notre équipe technique vous répond rapidement pour toute demande de devis, maintenance ou urgence conformité.
          </p>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#fe3106] shrink-0" />
              <span>{SITE.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#fe3106] shrink-0" />
              <a href={`tel:${SITE.phone}`} dir="ltr" className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#fe3106] shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </div>
          </div>
          <div className="pt-4 border-t border-white/15 text-xs text-blue-200 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Extincteurs conformes NM 21.9.013-015 — devis gratuit et facture</span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-8">
          {sent ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
              <h2 className="text-xl font-extrabold">Message envoyé avec succès !</h2>
              <p className="text-sm text-gray-600">
                Nous avons bien reçu votre demande et reviendrons vers vous très rapidement.
              </p>
              <Link to="/boutique" className="inline-block mt-3 text-sm font-bold text-[#fe3106]">
                Retourner à la boutique →
              </Link>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setSending(true);
                setError(false);
                try {
                  const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
                    method: 'POST',
                    headers: { 'content-type': 'application/json', accept: 'application/json' },
                    body: JSON.stringify({
                      _subject: `Message de contact — ${fd.get('name')}`,
                      _template: 'table',
                      _captcha: 'false',
                      _replyto: fd.get('email'),
                      Nom: fd.get('name'),
                      Telephone: fd.get('phone'),
                      Email: fd.get('email'),
                      Message: fd.get('message'),
                    }),
                  });
                  const body = (await res.json().catch(() => null)) as { success?: unknown } | null;
                  if (res.ok && String(body?.success) === 'true') {
                    setSent(true);
                  } else {
                    setError(true);
                  }
                } catch {
                  setError(true);
                } finally {
                  setSending(false);
                }
              }}
              className="space-y-4"
            >
              <h2 className="text-xl font-extrabold text-[#141617]">Envoyer un message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Nom *</label>
                  <input
                    required
                    name="name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Téléphone *</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email *</label>
                <input
                  required
                  type="email"
                  name="email"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  name="message"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
              </div>
              {error && (
                <p className="text-sm text-red-600 font-semibold">
                  L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:opacity-60 text-white font-bold text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? 'Envoi...' : 'Valider'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
