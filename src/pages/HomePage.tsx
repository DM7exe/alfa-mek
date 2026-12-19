import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  Flame,
  ShieldCheck,
  Store,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { SITE } from '../data/site';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { Reveal } from '../components/Reveal';
import { Marquee } from '../components/Marquee';
import { CountUp } from '../components/CountUp';

export const HomePage: React.FC = () => {
  const { lang, openQuoteWithSubject, addToCart } = useApp();
  const [catalogModal, setCatalogModal] = useState(false);

  const isAr = lang === 'ar';
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const riaPromo = PRODUCTS.find((p) => p.slug === 'robinet-dincendie-arme-dn25')!;
  const hydrant = PRODUCTS.find((p) => p.slug === 'poteau-incendie-dn100-bayard')!;
  const boule = PRODUCTS.find((p) => p.slug === 'boule-extincteur-anti-incendie')!;
  const riaCab = PRODUCTS.find((p) => p.slug === 'robinet-dincendie-arme-dn33-armoire')!;
  const sandbox = PRODUCTS.find((p) => p.slug === 'bac-a-sable-100-litres-pelle')!;

  const marqueeItems = isAr
    ? [
        'طفايات مطابقة لـ NM 21.9.013-015',
        'توصيل إلى جميع مدن المغرب',
        'عرض سعر مجاني بالبريد الإلكتروني',
        'بودرة ABC · ماء مرشوش · CO2',
        'مكناس — المغرب',
      ]
    : [
        'Extincteurs conformes NM 21.9.013-015',
        'Livraison partout au Maroc',
        'Devis gratuit par email',
        'Poudre ABC · Eau pulvérisée · CO2',
        'Meknès — Maroc',
      ];

  // Real figures only: no claims on clients, delays or certifications.
  const keyFigures: { value: number | string; label: string }[] = [
    { value: PRODUCTS.length, label: isAr ? 'منتجات في الكتالوج' : 'Produits au catalogue' },
    { value: 4, label: isAr ? 'عائلات التجهيزات' : 'Familles d’équipements' },
    { value: 3, label: isAr ? 'فئات الحريق A · B · C' : 'Classes de feu A · B · C' },
    { value: 'NM', label: '21.9.013 — 21.9.015' },
  ];

  return (
    <div>
      {/* 1. HERO BANNER */}
      <section className="relative bg-gradient-to-br from-[#141617] via-[#1e2229] to-[#0f2342] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #fe3106 0%, transparent 45%), radial-gradient(circle at 80% 70%, #2563eb 0%, transparent 40%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 py-14 lg:py-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isAr
                  ? 'طفايات مطابقة للمعايير المغربية — NM 21.9.013-015'
                  : 'Extincteurs conformes aux normes NM 21.9.013-015'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              {isAr ? (
                <>
                  خبير السلامة من الحرائق بالمغرب —{' '}
                  <span className="text-[#fe3106]">بيع، صيانة وتعبئة الطفايات</span>
                </>
              ) : (
                <>
                  Expert en Sécurité Incendie au Maroc —{' '}
                  <span className="text-[#fe3106]">Vente, Maintenance & Recharge d’Extincteurs</span>
                </>
              )}
            </h1>

            <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
              {isAr
                ? 'طفايات مطابقة للمعايير المغربية NM 21.9.013-015، حنفيات الحريق RIA، أنظمة الكشف FM-200 والتكوين المهني. توصيل إلى جميع مدن المغرب.'
                : 'Extincteurs conformes aux normes NM 21.9.013-015, livrés partout au Maroc — installation et conseils pour la conformité de vos locaux.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/boutique"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold shadow-lg shadow-[#fe3106]/30 transition-all"
              >
                <Store className="w-5 h-5" />
                <span>{isAr ? 'تصفح المتجر — BOUTIQUE' : 'BOUTIQUE — متجر'}</span>
              </Link>
              <Link
                to="/simulateur"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#0f2342] hover:bg-gray-100 font-bold transition-colors"
              >
                <Calculator className="w-5 h-5 text-[#fe3106]" />
                <span>{isAr ? 'حاسبة الطفايات' : 'Calculateur de Besoins'}</span>
              </Link>
              <button
                type="button"
                onClick={() => openQuoteWithSubject('Devis Express Sécurité Incendie')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/25 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{isAr ? 'طلب عرض سعر مجاني' : 'Devis Gratuit Express'}</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm bg-white/5 border border-white/15 rounded-3xl p-6 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="bg-white rounded-2xl p-3 flex flex-col items-center">
                  <ProductVisual type="ext-poudre-6" className="w-28 h-28" />
                  <span className="text-xs font-bold text-[#141617] mt-1">Poudre ABC 6 kg</span>
                  <span className="text-xs font-extrabold text-[#fe3106]">250 MAD HT</span>
                </div>
                <div className="bg-white rounded-2xl p-3 flex flex-col items-center">
                  <ProductVisual type="ext-co2-2" className="w-28 h-28" />
                  <span className="text-xs font-bold text-[#141617] mt-1">CO2 2 kg</span>
                  <span className="text-xs font-extrabold text-[#fe3106]">374 MAD HT</span>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-[#0f2342]/90 border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">Normes marocaines</div>
                  <div className="text-gray-300">NM 21.9.013-015</div>
                </div>
                <ShieldCheck className="w-8 h-8 text-emerald-400" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 1b. SCROLLING BAND */}
      <Marquee items={marqueeItems} />

      {/* 1c. KEY FIGURES */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFigures.map((figure) => (
              <div key={figure.label} className="text-center">
                <div
                  className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                    typeof figure.value === 'number' ? 'text-[#0f2342]' : 'text-[#fe3106]'
                  }`}
                >
                  {typeof figure.value === 'number' ? <CountUp value={figure.value} /> : figure.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">{figure.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 2. 3-CARD TRUST / VALUE STRIP */}
      <section className="bg-[#fafafb] border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <button
              type="button"
              onClick={() => openQuoteWithSubject('Diagnostic gratuit de conformité')}
              className="text-start bg-white rounded-3xl p-6 border border-gray-100 hover:border-[#fe3106] shadow-soft flex items-center gap-4 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center shrink-0">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-[#141617]">
                  {isAr ? 'عرض سعر مجاني وسريع' : 'Devis Gratuit Express'}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {isAr ? 'تشخيص مجاني لمطابقة مقرك' : 'Diagnostic gratuit de conformité'}
                </p>
              </div>
            </button>

            <Link
              to="/certifications"
              className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-[#0f2342] shadow-soft flex items-center gap-4 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0f2342] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-[#141617]">
                  {isAr ? 'المعايير المغربية' : 'Normes marocaines'}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">NM 21.9.013-015 • NF EN3</p>
              </div>
            </Link>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-[#141617]">
                  {isAr ? 'التوصيل لجميع المدن' : 'Livraison au Maroc'}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {isAr ? 'إلى جميع مدن المغرب' : 'Partout au Maroc'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED 6-PRODUCT GRID */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#fe3106]">
                {isAr ? 'الأكثر طلباً في المغرب' : 'Catalogue — Normes NM'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141617] mt-1">
                {isAr ? 'طفايات الحريق المطابقة للمعايير' : 'Nos Extincteurs les Plus Demandés'}
              </h2>
            </div>
            <Link
              to="/boutique"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#fe3106] hover:underline"
            >
              <span>
                {isAr
                  ? `عرض جميع المنتجات (${PRODUCTS.length})`
                  : `Voir toute la boutique (${PRODUCTS.length} produits)`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Reveal className="swipe-rail grid grid-flow-col auto-cols-[85%] gap-4 overflow-x-auto sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:gap-6 sm:overflow-visible lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4. NORMS & RIA -25% PROMO BANNER */}
      <section className="py-16 bg-[#fafafb]">
        <Reveal className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0f2342] text-xs font-bold">
                {isAr ? 'مزود طفايات مطابقة للمعايير المغربية' : 'Fournisseur d’extincteurs conformes aux normes NM au Maroc'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141617]">
                {isAr
                  ? 'جودة مضمونة ومعدات مطابقة للمعايير'
                  : 'Matériel conforme aux normes NM 21.9.013-015'}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {isAr
                  ? 'نجهز الشركات، المصانع، الفنادق والمحلات التجارية بطفايات حريق وأنظمة إطفاء مطابقة للمعايير المغربية NM مع متابعة الصيانة السنوية.'
                  : 'Nous équipons les entreprises, usines, hôtels, cliniques et ERP avec du matériel conforme aux normes NM, livré prêt à poser avec supports muraux, signalétique et suivi annuel.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#141617]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{isAr ? 'توصيل إلى جميع مدن المغرب' : 'Livraison dans tout le Maroc'}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#141617]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{isAr ? 'خدمة ما بعد البيع والصيانة' : 'Service après-vente & maintenance'}</span>
                </div>
              </div>
            </div>

            {/* RIA -25% Promo Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0f2342] to-[#1e3a6d] rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-4 end-4 px-3 py-1 rounded-full bg-[#fe3106] text-white text-xs font-extrabold">
                -25% PROMO
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-xl p-2 shrink-0">
                  <ProductVisual type="ria-dn25" className="w-24 h-24" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                    R.I.A • EN 671-1
                  </div>
                  <h3 className="text-lg font-extrabold">
                    {isAr ? 'حنفية الحريق المسلحة DN25' : 'Robinet d’Incendie Armé DN25'}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#fe3106]">
                      {riaPromo.priceHT.toLocaleString('fr-MA')} DH
                    </span>
                    <span className="text-xs line-through text-gray-300">
                      {riaPromo.oldPriceHT?.toLocaleString('fr-MA')} DH
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  data-order-action
                  onClick={() => addToCart(riaPromo, 1)}
                  className="flex-1 py-2.5 rounded-lg bg-[#fe3106] hover:bg-[#e02401] text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'أضف للسلة' : 'Commander maintenant'}
                </button>
                <Link
                  to={`/produit/${riaPromo.slug}`}
                  className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
                >
                  {isAr ? 'التفاصيل' : 'Voir fiche'}
                </Link>
              </div>
            </div>
          </div>

          {/* 5. ÉQUIPEMENTS DE SÉCURITÉ INCENDIE (3 CARDS) */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#141617] mb-5">
              {isAr ? 'تجهيزات السلامة والوقاية من الحريق' : 'Équipements de Sécurité Incendie & Voirie'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[hydrant, boule, riaCab].map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>

          {/* 6. BAC À SABLE 100L SPOTLIGHT */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-soft grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center bg-[#f9f9fb] rounded-2xl p-6">
              <ProductVisual type="sandbox-100l" className="w-44 h-44" />
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-extrabold uppercase text-[#fe3106]">
                {isAr ? 'الوقاية في المواقف والمحطات' : 'Parkings, Stations & Entrepôts'}
              </span>
              <h2 className="text-2xl font-extrabold text-[#141617]">
                {isAr
                  ? 'صندوق رمل 100 لتر مطابق لمعايير السلامة'
                  : 'Bac à sable de 100 litres conforme aux normes de sécurité'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#f9f9fb] border border-gray-100">
                  <div className="font-bold text-[#141617] mb-1">
                    {isAr ? 'متانة وقوة تحمل' : 'Robustesse et durabilité'}
                  </div>
                  <p className="text-gray-600">
                    {isAr
                      ? 'بولي إيثيلين عالي الكثافة مقاوم للأشعة والصدمات.'
                      : 'Polyéthylène haute densité traité anti-UV & chocs.'}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#f9f9fb] border border-gray-100">
                  <div className="font-bold text-[#141617] mb-1">
                    {isAr ? 'عملي وسهل الاستخدام' : 'Pratique et fonctionnel'}
                  </div>
                  <p className="text-gray-600">
                    {isAr
                      ? 'مزود بمجرفة إطفاء مخصصة وغطاء مائل محكم.'
                      : 'Livré avec pelle incendie dédiée et couvercle incliné.'}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#f9f9fb] border border-gray-100">
                  <div className="font-bold text-[#141617] mb-1">
                    {isAr ? 'متعدد الاستعمالات' : 'Polyvalent'}
                  </div>
                  <p className="text-gray-600">
                    {isAr
                      ? 'مثالي للمحروقات والمرائب والمناطق الحساسة.'
                      : 'Idéal pour hydrocarbures, garages et zones ATEX.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-order-action
                  onClick={() => addToCart(sandbox, 1)}
                  className="px-5 py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white text-sm font-bold cursor-pointer"
                >
                  {isAr ? 'أضف للسلة — 790 د.م.' : `Ajouter au panier — ${sandbox.priceHT} MAD HT`}
                </button>
                <Link
                  to={`/produit/${sandbox.slug}`}
                  className="px-5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold hover:border-[#fe3106]"
                >
                  {isAr ? 'المواصفات التقنية' : 'Fiche technique'}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. THREE CORE SERVICES */}
      <section id="a-propos" className="py-14 bg-white scroll-mt-24">
        <Reveal className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141617]">
              {isAr
                ? 'خبراء السلامة من الحرائق وصيانة الطفايات بالمغرب'
                : 'Experts en Sécurité Incendie et Maintenance d’Extincteurs au Maroc'}
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? 'مرافقة شاملة من التشخيص والبيع إلى الصيانة الدورية والتكوين.'
                : 'Un accompagnement clé en main pour la mise en conformité de vos locaux professionnels.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-gray-100 p-6 shadow-soft flex flex-col justify-between hover:shadow-lift transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center mb-4">
                  <Store className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#141617] mb-2">
                  {isAr ? 'البيع والتوزيع' : 'Vente & Distribution'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isAr
                    ? 'طفايات مطابقة للمعايير، حنفيات RIA، فوهات الحريق، كواشف الدخان ولوحات التشوير.'
                    : 'Extincteurs conformes NM, RIA, poteaux d’incendie, détecteurs de fumée et signalisation photoluminescente.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteWithSubject('Vente & Distribution — Devis Matériel')}
                className="mt-6 w-full py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white text-sm font-bold cursor-pointer"
              >
                {isAr ? 'طلب عرض سعر' : 'Demander un devis'}
              </button>
            </div>

            <div className="rounded-3xl border border-gray-100 p-6 shadow-soft flex flex-col justify-between hover:shadow-lift transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0f2342] flex items-center justify-center mb-4">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#141617] mb-2">
                  {isAr ? 'الصيانة وإعادة التعبئة' : 'Maintenance & Recharge'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isAr
                    ? 'فحوصات سنوية وفق NM 21.9.015، إعادة تعبئة البودرة و CO2 والماء مع تحديث سجل السلامة.'
                    : 'Vérifications annuelles réglementaires NM 21.9.015, rechargement poudre/CO2/eau, épreuves hydrauliques et registre de sécurité.'}
                </p>
              </div>
              <Link
                to="/maintenance"
                className="mt-6 block text-center w-full py-2.5 rounded-xl bg-[#0f2342] hover:bg-[#193663] text-white text-sm font-bold"
              >
                {isAr ? 'اكتشف حلول الصيانة' : 'Nos solutions'}
              </Link>
            </div>

            <div className="rounded-3xl border border-gray-100 p-6 shadow-soft flex flex-col justify-between hover:shadow-lift transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                  <Flame className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#141617] mb-2">
                  {isAr ? 'التركيب، التدقيق و FM-200' : 'Installation, Audit & FM-200'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isAr
                    ? 'تركيب كواشف الدخان، مخططات الإخلاء، أنظمة الإطفاء التلقائي FM-200 والتكوين المهني EPI / SST.'
                    : 'Pose de détecteurs, plans d’évacuation, extinction automatique FM-200 pour salles serveurs et formations EPI / SST.'}
                </p>
              </div>
              <Link
                to="/detection-fm200"
                className="mt-6 block text-center w-full py-2.5 rounded-xl border-2 border-[#0f2342] text-[#0f2342] hover:bg-[#0f2342] hover:text-white text-sm font-bold transition-colors"
              >
                {isAr ? 'المزيد من المعلومات' : 'En savoir plus'}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. CERTIFICATIONS (DARK NAVY CARDS) + DOWNLOADABLE CATALOG BANNER */}
      <section className="py-14 bg-[#0f2342] text-white">
        <Reveal className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {isAr ? 'المعايير والمراجع التقنية' : 'NOS NORMES ET RÉFÉRENTIELS'}
            </h2>
            <p className="text-blue-200 text-sm mt-1">
              Conformité NM 21.9.013 • NM 21.9.014 • NM 21.9.015
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-6 text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#0f2342] font-extrabold text-xl flex items-center justify-center">
                NF
              </div>
              <h3 className="font-bold text-lg">Norme EN3 — essais feu</h3>
              <p className="text-xs text-blue-100">
                Les extincteurs portatifs sont testés selon la norme européenne EN3 (foyers A et B).
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 border-2 border-amber-400/60 p-6 text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#fe3106] text-white font-extrabold text-xl flex items-center justify-center">
                NM
              </div>
              <h3 className="font-bold text-lg">Référentiel marocain NM</h3>
              <p className="text-xs text-amber-200 font-semibold">
                Normes NM 21.9.013 à 015
              </p>
              <p className="text-xs text-blue-100">
                Référentiel marocain appliqué aux extincteurs portatifs, mobiles et à leur maintenance.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-6 text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#0f2342] font-extrabold text-xl flex items-center justify-center">
                CE
              </div>
              <h3 className="font-bold text-lg">Marquage CE</h3>
              <p className="text-xs text-blue-100">
                Marquage CE des équipements sous pression (directive 2014/68/UE).
              </p>
            </div>
          </div>

          {/* Printable Catalog Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#fe3106] to-[#b81c00] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-amber-200">
                {isAr ? 'دليل الطفايات المحمولة' : 'Catalogue d’extincteurs portatifs 2026–2027'}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                {isAr
                  ? 'لدينا مجموعة متكاملة من طفايات الحريق المحمولة — حمّل الكتالوج الشامل'
                  : 'Téléchargez ou imprimez notre Offre Globale & Fiches Techniques'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setCatalogModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#141617] hover:bg-gray-100 font-extrabold text-sm shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#fe3106]" />
              <span>{isAr ? 'عرض / طباعة الكتالوج' : 'VOIR L’OFFRE GLOBALE (PDF)'}</span>
            </button>
          </div>
        </Reveal>
      </section>

      {/* Printable Catalog Modal */}
      {catalogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-[#141617] text-white flex items-center justify-between no-print">
              <h3 className="font-bold">Catalogue Officiel {SITE.name} — Offre Globale 2026</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-[#fe3106] text-white text-xs font-bold cursor-pointer"
                >
                  Imprimer / Sauvegarder PDF
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogModal(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <div className="text-xl font-extrabold text-[#0f2342]">{SITE.name}</div>
                  <div className="text-xs text-gray-500">
                    {SITE.address} • Normes NM 21.9.013-015
                  </div>
                </div>
                <div className="text-xs text-end text-gray-600">
                  <div>Tél : {SITE.phoneDisplay}</div>
                  <div>WhatsApp : {SITE.phoneDisplay}</div>
                </div>
              </div>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="p-2 border">Produit</th>
                    <th className="p-2 border">Catégorie</th>
                    <th className="p-2 border">Norme</th>
                    <th className="p-2 border text-right">Prix HT (MAD)</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.id} className="border-b">
                      <td className="p-2 border font-semibold">{p.name}</td>
                      <td className="p-2 border">{p.categoryLabel}</td>
                      <td className="p-2 border">{p.specs.norm}</td>
                      <td className="p-2 border text-right font-bold">
                        {p.priceHT.toLocaleString('fr-MA')} DH
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
