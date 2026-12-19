import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { FireClass, ProductCategory } from '../types';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_TABS: { id: ProductCategory | 'all'; fr: string; ar: string }[] = [
  { id: 'all', fr: 'Tous les produits', ar: 'جميع المنتجات' },
  { id: 'poudre', fr: 'Poudre ABC', ar: 'بودرة ABC' },
  { id: 'co2', fr: 'CO2', ar: 'ثاني أكسيد الكربون' },
  { id: 'eau', fr: 'Eau Pulvérisée', ar: 'ماء مرشوش' },
  { id: 'ria', fr: 'RIA & PIA', ar: 'حنفيات RIA' },
  { id: 'detection', fr: 'Détection & Extinction', ar: 'الكشف والإطفاء' },
  { id: 'voirie', fr: 'Poteaux & Bacs', ar: 'فوهات وصناديق' },
];

export const ShopPage: React.FC = () => {
  const { lang } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = (searchParams.get('cat') as ProductCategory | 'all') || 'all';

  const [query, setQuery] = useState('');
  const [fireClass, setFireClass] = useState<FireClass | 'all'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const isAr = lang === 'ar';

  const setCategory = (cat: ProductCategory | 'all') => {
    if (cat === 'all') {
      searchParams.delete('cat');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ cat });
    }
  };

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCat !== 'all') {
      list = list.filter((p) => p.category === activeCat);
    }
    if (fireClass !== 'all') {
      list = list.filter((p) => p.fireClasses.includes(fireClass));
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.specs.norm.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceHT - b.priceHT);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceHT - a.priceHT);
    }
    return list;
  }, [activeCat, fireClass, query, sortBy]);

  return (
    <div className="bg-[#fafafb] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#fe3106]">
                {isAr ? 'متجر معدات السلامة' : 'BOUTIQUE SÉCURITÉ INCENDIE MAROC'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141617] mt-1">
                {isAr ? 'كتالوج المنتجات المطابقة للمعايير المغربية' : 'Catalogue Équipements — Normes NM 21.9.013-015'}
              </h1>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? 'ابحث عن طفاية، RIA، CO2...' : 'Rechercher extincteur, RIA, CO2...'}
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
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-gray-100">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeCat === tab.id
                    ? 'bg-[#fe3106] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isAr ? tab.ar : tab.fr}
              </button>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 bg-white rounded-2xl border border-gray-100 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-[#141617]">
              {filtered.length} {isAr ? 'منتج متوفر' : 'produits affichés'}
            </span>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-gray-600 font-medium">
                {isAr ? 'فئة الحريق:' : 'Classe de feu :'}
              </span>
              {(['all', 'A', 'B', 'C', 'E'] as const).map((fc) => (
                <button
                  key={fc}
                  type="button"
                  onClick={() => setFireClass(fc)}
                  className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                    fireClass === fc
                      ? 'bg-[#0f2342] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {fc === 'all' ? (isAr ? 'الكل' : 'Toutes') : fc}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold bg-white"
            >
              <option value="default">{isAr ? 'الترتيب الافتراضي' : 'Trier : Par défaut'}</option>
              <option value="price-asc">{isAr ? 'السعر: من الأقل للأعلى' : 'Prix croissant'}</option>
              <option value="price-desc">{isAr ? 'السعر: من الأعلى للأقل' : 'Prix décroissant'}</option>
            </select>

            <div className="inline-flex border border-gray-200 rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setLayout('grid')}
                className={`p-1.5 cursor-pointer ${
                  layout === 'grid' ? 'bg-[#fe3106] text-white' : 'bg-white text-gray-600'
                }`}
                aria-label="Vue grille"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('list')}
                className={`p-1.5 cursor-pointer ${
                  layout === 'list' ? 'bg-[#fe3106] text-white' : 'bg-white text-gray-600'
                }`}
                aria-label="Vue liste"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Results */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-12 text-center space-y-3">
            <p className="text-gray-600 font-semibold">
              {isAr ? 'لم يتم العثور على منتجات مطابقة.' : 'Aucun produit ne correspond à vos critères.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setFireClass('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#fe3106] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'إعادة ضبط الفلاتر' : 'Réinitialiser les filtres'}
            </button>
          </div>
        ) : (
          <div
            className={
              layout === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7'
                : 'space-y-4'
            }
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} layout={layout} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
