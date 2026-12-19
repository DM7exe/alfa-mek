import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, FileText, ShoppingBag, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';
import type { Product } from '../types';

type FacilityType = 'office' | 'warehouse' | 'retail' | 'hotel' | 'server' | 'parking';

export const CalculatorPage: React.FC = () => {
  const { lang, addToCart, openQuoteWithSubject } = useApp();
  const isAr = lang === 'ar';

  const [facility, setFacility] = useState<FacilityType>('office');
  const [surface, setSurface] = useState(250);
  const [floors, setFloors] = useState(1);
  const [hasElectricRoom, setHasElectricRoom] = useState(true);
  const [hasHydrocarbons, setHasHydrocarbons] = useState(false);

  const recommendation = useMemo(() => {
    const items: { product: Product; qty: number; reason: string }[] = [];

    const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;

    // 1 base 6kg/6L per 200 m2 and at least 1 per floor
    const baseUnits = Math.max(floors, Math.ceil(surface / 200));

    if (facility === 'office' || facility === 'hotel') {
      items.push({
        product: bySlug('extincteur-eau-pulverisee-6l-additif'),
        qty: baseUnits,
        reason: `Protection principale (1 appareil / 200 m² & par niveau, sans poudre salissante)`,
      });
    } else if (facility === 'server') {
      items.push({
        product: bySlug('extincteur-co2-5-kg'),
        qty: Math.max(1, floors),
        reason: 'Intervention gaz propre sans résidu pour local informatique',
      });
      items.push({
        product: bySlug('boule-extincteur-anti-incendie'),
        qty: 1,
        reason: 'Extinction automatique au-dessus du tableau électrique',
      });
    } else {
      items.push({
        product: bySlug('extincteur-poudre-abc-6-kg'),
        qty: baseUnits,
        reason: `Protection polyvalente ABC (1 appareil / 200 m² & par niveau)`,
      });
    }

    if (hasElectricRoom && facility !== 'server') {
      items.push({
        product: bySlug('extincteur-co2-2-kg'),
        qty: Math.max(1, floors),
        reason: 'Armoires électriques / TGBT et postes informatiques',
      });
    }

    if ((facility === 'warehouse' || facility === 'retail') && surface >= 400) {
      items.push({
        product: bySlug('robinet-dincendie-arme-dn25'),
        qty: Math.ceil(surface / 600),
        reason: 'Surface > 400 m² : couverture hydraulique permanente RIA DN25',
      });
    }

    if (facility === 'warehouse' && surface >= 800) {
      items.push({
        product: bySlug('extincteur-poudre-abc-50-kg-roues'),
        qty: 1,
        reason: 'Unité mobile 50 kg pour grand volume industriel',
      });
    }

    if (hasHydrocarbons || facility === 'parking') {
      items.push({
        product: bySlug('bac-a-sable-100-litres-pelle'),
        qty: Math.max(1, Math.ceil(surface / 500)),
        reason: 'Absorption et extinction hydrocarbures / zones stationnement',
      });
    }

    const totalHT = items.reduce((sum, x) => sum + x.product.priceHT * x.qty, 0);
    return { items, totalHT };
  }, [facility, surface, floors, hasElectricRoom, hasHydrocarbons]);

  const handleAddPackToCart = () => {
    recommendation.items.forEach(({ product, qty }) => addToCart(product, qty));
  };

  const facilityLabels: { id: FacilityType; label: string; labelAr: string }[] = [
    { id: 'office', label: 'Bureaux / Agence', labelAr: 'مكاتب / وكالة' },
    { id: 'warehouse', label: 'Entrepôt / Usine', labelAr: 'مستودع / مصنع' },
    { id: 'retail', label: 'Commerce / Restaurant', labelAr: 'محل تجاري / مطعم' },
    { id: 'hotel', label: 'Hôtel / Clinique / École', labelAr: 'فندق / مصحة / مدرسة' },
    { id: 'server', label: 'Salle Serveurs / IT', labelAr: 'غرفة خوادم' },
    { id: 'parking', label: 'Parking / Station', labelAr: 'مرآب / محطة وقود' },
  ];

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="bg-gradient-to-r from-[#0f2342] to-[#1e3a6d] text-white rounded-3xl p-8">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4" />
            <span>Simulateur Conformité Maroc — NM 21.9.015</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {isAr
              ? 'احسب احتياجات مقرك من طفايات الحريق ومعدات السلامة'
              : 'Calculez le dimensionnement incendie exact de vos locaux'}
          </h1>
          <p className="text-blue-100 text-sm mt-2 max-w-2xl">
            {isAr
              ? 'أدخل نوع النشاط والمساحة وعدد الطوابق للحصول على توصية مطابقة للمعايير المغربية مع إمكانية الإضافة الفورية للسلة.'
              : 'Renseignez votre activité, surface et risques spécifiques pour obtenir la dotation recommandée (extincteurs, CO2, RIA, détection, signalétique) et l’ajouter en un clic.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200 p-6 space-y-6 h-fit">
            <div>
              <label className="block text-xs font-extrabold uppercase text-gray-500 mb-2.5">
                {isAr ? 'نوع النشاط' : 'Type d’établissement'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {facilityLabels.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFacility(f.id)}
                    className={`p-3 rounded-xl border text-start text-xs font-bold transition-all cursor-pointer ${
                      facility === f.id
                        ? 'border-[#fe3106] bg-[#fff2ef] text-[#fe3106]'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {isAr ? f.labelAr : f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                <span>{isAr ? 'المساحة الإجمالية (م²)' : 'Surface totale (m²)'}</span>
                <span className="text-[#fe3106] text-sm">{surface} m²</span>
              </div>
              <input
                type="range"
                min={50}
                max={3000}
                step={50}
                value={surface}
                onChange={(e) => setSurface(Number(e.target.value))}
                className="w-full accent-[#fe3106]"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>50 m²</span>
                <span>1500 m²</span>
                <span>3000 m²</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">
                {isAr ? 'عدد الطوابق' : 'Nombre de niveaux / étages'}
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setFloors(n)}
                    className={`flex-1 py-2 rounded-lg border text-sm font-bold cursor-pointer ${
                      floors === n
                        ? 'bg-[#0f2342] text-white border-[#0f2342]'
                        : 'border-gray-200 text-gray-700'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-gray-100">
              <div className="text-xs font-extrabold uppercase text-gray-500">
                {isAr ? 'مخاطر خاصة' : 'Risques spécifiques présents'}
              </div>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasElectricRoom}
                  onChange={(e) => setHasElectricRoom(e.target.checked)}
                  className="accent-[#fe3106] w-4 h-4"
                />
                <span>Tableau électrique / TGBT / Baies informatiques</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasHydrocarbons}
                  onChange={(e) => setHasHydrocarbons(e.target.checked)}
                  className="accent-[#fe3106] w-4 h-4"
                />
                <span>Stockage carburants, solvants ou parking couvert</span>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#141617]">
                  {isAr ? 'التجهيز الموصى به لمطابقة المعايير' : 'Dotation Recommandée (Normes NM)'}
                </h2>
                <p className="text-xs text-gray-500">
                  Basée sur {surface} m², {floors} niveau(x) — Règle 1 extincteur / 200 m² & risques spéciaux
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4" />
                Conforme NM 21.9.015
              </span>
            </div>

            <div className="divide-y divide-gray-100">
              {recommendation.items.map(({ product, qty, reason }) => (
                <div key={product.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="font-bold text-sm text-[#141617]">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#fe3106] text-white text-xs me-2">
                        {qty}×
                      </span>
                      {isAr ? product.nameAr : product.name}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{reason}</span>
                    </div>
                  </div>
                  <div className="text-end shrink-0">
                    <div className="font-extrabold text-sm text-[#141617]">
                      {(product.priceHT * qty).toLocaleString('fr-MA')} MAD HT
                    </div>
                    <div className="text-[11px] text-gray-400">
                      ({product.priceHT.toLocaleString('fr-MA')} DH/u)
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#f9f9fb] border border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-gray-500 font-semibold">Estimation globale matériel HT</div>
                <div className="text-2xl font-extrabold text-[#fe3106]">
                  {recommendation.totalHT.toLocaleString('fr-MA')} MAD HT
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleAddPackToCart}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold text-sm cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? 'أضف الحزمة كاملة للسلة' : 'Ajouter le pack au panier'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openQuoteWithSubject(
                      `Devis Simulateur (${facility}, ${surface} m², ${floors} niveaux) — Estimation ${recommendation.totalHT} MAD HT`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#0f2342] text-[#0f2342] hover:bg-[#0f2342] hover:text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{isAr ? 'طلب عرض سعر رسمي' : 'Recevoir devis PDF'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
