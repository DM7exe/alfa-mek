import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import type { Product } from '../types';
import { useApp } from '../context/AppContext';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const { lang, addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const isAr = lang === 'ar';
  const title = isAr ? product.nameAr : product.name;
  const desc = isAr ? product.shortDescAr : product.shortDesc;
  const catLabel = isAr ? product.categoryLabelAr : product.categoryLabel;

  const handleAdd = () => {
    addToCart(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  if (layout === 'list') {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 shadow-soft hover:border-[#fe3106]/30 hover:shadow-lift transition-all p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center">
        <Link
          to={`/produit/${product.slug}`}
          className="w-full sm:w-44 h-40 rounded-xl bg-[#f9f9fb] flex items-center justify-center shrink-0 relative overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 w-28 h-6 rounded-[50%] bg-[#0f2342]/10 blur-xl"
          />
          <ProductVisual type={product.visualType} imageUrl={product.imageUrl} name={title} className="w-32 h-32" />
          {product.badge && (
            <span className="absolute top-2.5 start-2.5 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#0f2342] text-white">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold text-[#fe3106] uppercase tracking-wide">
              {catLabel}
            </span>
            <div className="flex gap-1">
              {product.fireClasses.map((fc) => (
                <span
                  key={fc}
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-700"
                >
                  {isAr ? `فئة ${fc}` : `Classe ${fc}`}
                </span>
              ))}
            </div>
          </div>
          <Link to={`/produit/${product.slug}`}>
            <h3 className="text-lg font-bold text-[#141617] hover:text-[#fe3106] transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{desc}</p>
          <div className="text-xs text-gray-500 mt-2">
            {product.specs.norm} • {product.specs.capacity}
          </div>
          {typeof product.stock === 'number' && (
            <div
              className={`text-xs font-bold mt-1 ${
                product.stock > 0 ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {product.stock > 0
                ? isAr
                  ? `${product.stock} في المخزون`
                  : `${product.stock} en stock`
                : isAr
                  ? 'غير متوفر'
                  : 'Rupture de stock'}
            </div>
          )}
        </div>

        <div className="w-full sm:w-52 shrink-0 flex flex-col items-stretch sm:items-end gap-3 border-t sm:border-t-0 sm:border-s border-gray-100 pt-3 sm:pt-0 sm:ps-5">
          <div className="sm:text-end">
            {product.oldPriceHT && (
              <div className="text-xs text-gray-400 line-through">
                {product.oldPriceHT.toLocaleString('fr-MA')} {isAr ? 'د.م.' : 'MAD HT'}
              </div>
            )}
            <div className="text-2xl font-extrabold text-[#141617]">
              {product.priceHT.toLocaleString('fr-MA')}{' '}
              <span className="text-xs font-semibold text-gray-500">
                {isAr ? 'د.م. (بدون ضريبة)' : 'MAD HT'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 hover:text-[#fe3106] cursor-pointer"
                aria-label="Diminuer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="p-2 hover:text-[#fe3106] cursor-pointer"
                aria-label="Augmenter"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              data-order-action
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-bold text-white transition-colors cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed ${
                justAdded ? 'bg-emerald-600' : 'bg-[#fe3106] hover:bg-[#e02401]'
              }`}
            >
              {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              <span>{justAdded ? (isAr ? 'تمت الإضافة' : 'Ajouté') : (isAr ? 'أضف للسلة' : 'Ajouter')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 shadow-soft hover:border-emerald-500/30 hover:shadow-lift transition-all flex flex-col overflow-hidden">
      <Link
        to={`/produit/${product.slug}`}
        className="relative bg-[#f9f9fb] h-56 flex items-center justify-center p-5 overflow-hidden"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 w-40 h-8 rounded-[50%] bg-[#0f2342]/10 blur-xl"
        />
        <ProductVisual
          type={product.visualType}
          imageUrl={product.imageUrl}
          name={title}
          className="w-40 h-40 group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span
            className={`absolute top-3 start-3 px-2.5 py-1 rounded-md text-[11px] font-bold shadow-xs ${
              product.badge.includes('Promo')
                ? 'bg-[#fe3106] text-white'
                : product.badge === 'Best-seller'
                ? 'bg-amber-500 text-white'
                : 'bg-[#0f2342] text-white'
            }`}
          >
            {product.badge}
          </span>
        )}
        <div className="absolute bottom-2.5 end-2.5 flex gap-1">
          {product.fireClasses.map((fc) => (
            <span
              key={fc}
              title={`Classe de feu ${fc}`}
              className="w-6 h-6 rounded-full bg-white/95 border border-gray-200 text-[11px] font-extrabold text-[#141617] flex items-center justify-center shadow-xs"
            >
              {fc}
            </span>
          ))}
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#fe3106] mb-1">
          {catLabel}
        </div>
        <Link to={`/produit/${product.slug}`}>
          <h3 className="font-bold text-[#141617] group-hover:text-[#fe3106] transition-colors line-clamp-2 min-h-[2.75rem]">
            {title}
          </h3>
        </Link>
        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 flex-1">{desc}</p>

        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              {product.oldPriceHT && (
                <span className="text-xs text-gray-400 line-through me-2">
                  {product.oldPriceHT.toLocaleString('fr-MA')} DH
                </span>
              )}
              <span className="text-xl font-extrabold text-[#141617]">
                {product.priceHT.toLocaleString('fr-MA')}{' '}
                <span className="text-xs font-semibold text-gray-500">
                  {isAr ? 'د.م. HT' : 'MAD HT'}
                </span>
              </span>
              {typeof product.stock === 'number' && (
                <span
                  className={`block text-[11px] font-bold mt-0.5 ${
                    product.stock > 0 ? 'text-emerald-600' : 'text-red-600'
                  }`}
                >
                  {product.stock > 0
                    ? isAr
                      ? `${product.stock} في المخزون`
                      : `${product.stock} en stock`
                    : isAr
                      ? 'غير متوفر'
                      : 'Rupture de stock'}
                </span>
              )}
            </div>
            <Link
              to={`/produit/${product.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f2342] hover:text-[#fe3106]"
            >
              <span>{isAr ? 'التفاصيل' : 'Détails'}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-2 py-2 hover:text-[#fe3106] cursor-pointer"
                aria-label="Diminuer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-2 py-2 hover:text-[#fe3106] cursor-pointer"
                aria-label="Augmenter"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              data-order-action
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold text-white transition-colors cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed ${
                justAdded ? 'bg-emerald-600' : 'bg-[#fe3106] hover:bg-[#e02401]'
              }`}
            >
              {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              <span>
                {justAdded
                  ? isAr
                    ? 'تمت الإضافة'
                    : 'Ajouté !'
                  : isAr
                  ? 'أضف إلى السلة'
                  : 'Ajouter au panier'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
