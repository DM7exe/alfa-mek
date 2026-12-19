import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';
import { ProductVisual, resolveProductImage } from '../components/ProductVisual';
import { ProductZoom } from '../components/ProductZoom';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { lang, addToCart, openQuoteWithSubject } = useApp();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'specs'>('desc');

  const isAr = lang === 'ar';
  const product = PRODUCTS.find((p) => p.slug === slug);
  const productImage = product ? resolveProductImage(product.visualType, product.imageUrl) : undefined;

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold">
          {isAr ? 'المنتج غير موجود' : 'Produit introuvable'}
        </h1>
        <Link
          to="/boutique"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#fe3106] text-white font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          {isAr ? 'العودة إلى المتجر' : 'Retour à la boutique'}
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const fallbackRelated =
    related.length >= 3
      ? related
      : [...related, ...PRODUCTS.filter((p) => p.id !== product.id && !related.includes(p))].slice(0, 3);

  const priceTTC = Math.round(product.priceHT * 1.2 * 100) / 100;

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-[#fe3106]">
            {isAr ? 'الرئيسية' : 'Accueil'}
          </Link>
          <span>/</span>
          <Link to="/boutique" className="hover:text-[#fe3106]">
            {isAr ? 'المتجر' : 'Boutique'}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#141617]">
            {isAr ? product.nameAr : product.name}
          </span>
        </nav>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Visual */}
          <div className="lg:col-span-5 bg-[#f9f9fb] rounded-2xl border border-gray-100 flex flex-col items-center justify-center p-8 relative">
            {productImage ? (
              <ProductZoom
                src={productImage}
                alt={isAr ? product.nameAr : product.name}
                className="w-64 h-64"
              />
            ) : (
              <ProductVisual
                type={product.visualType}
                imageUrl={product.imageUrl}
                name={isAr ? product.nameAr : product.name}
                className="w-64 h-64"
              />
            )}
            {product.badge && (
              <span className="absolute top-4 start-4 px-3 py-1 rounded-lg bg-[#0f2342] text-white text-xs font-bold">
                {product.badge}
              </span>
            )}
            <div className="flex flex-wrap gap-2 mt-4">
              {product.certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-bold text-[#0f2342]"
                >
                  ✓ {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#fe3106]">
                {isAr ? product.categoryLabelAr : product.categoryLabel}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141617] mt-1">
                {isAr ? product.nameAr : product.name}
              </h1>
              <p className="text-gray-600 mt-2">{isAr ? product.shortDescAr : product.shortDesc}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#f9f9fb] border border-gray-200 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                {product.oldPriceHT && (
                  <span className="text-sm text-gray-400 line-through me-2">
                    {product.oldPriceHT.toLocaleString('fr-MA')} MAD HT
                  </span>
                )}
                <div className="text-3xl font-extrabold text-[#fe3106]">
                  {product.priceHT.toLocaleString('fr-MA')}{' '}
                  <span className="text-sm font-bold text-[#141617]">
                    {isAr ? 'د.م. (بدون ضريبة)' : 'MAD HT'}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {isAr ? `شامل الضريبة (TTC): ${priceTTC} د.م.` : `Soit ${priceTTC.toLocaleString('fr-MA')} MAD TTC (TVA 20%)`}
                </div>
              </div>
              {product.stock === 0 ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 px-3 py-1.5 rounded-full">
                  {isAr ? 'غير متوفر' : 'Rupture de stock'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  {typeof product.stock === 'number'
                    ? isAr
                      ? `${product.stock} في المخزون`
                      : `${product.stock} en stock`
                    : isAr
                      ? 'متوفر'
                      : 'En stock'}
                </span>
              )}
            </div>

            {/* Fire Classes */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-gray-700">
                {isAr ? 'فئات الحرائق المتوافقة:' : 'Classes de feu compatibles :'}
              </span>
              {product.fireClasses.map((fc) => (
                <span
                  key={fc}
                  className="px-2.5 py-1 rounded-md bg-[#141617] text-white font-bold"
                >
                  {isAr ? `فئة ${fc}` : `Classe ${fc}`}
                </span>
              ))}
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-gray-300 rounded-xl bg-gray-50">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3 hover:text-[#fe3106] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-extrabold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3.5 py-3 hover:text-[#fe3106] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                data-order-action
                onClick={() => addToCart(product, qty)}
                disabled={product.stock === 0}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{isAr ? 'أضف إلى السلة' : 'Ajouter au panier'}</span>
              </button>

              <button
                type="button"
                onClick={() => openQuoteWithSubject(`Devis volume : ${product.name}`)}
                className="inline-flex items-center gap-2 py-3.5 px-5 rounded-xl border border-gray-300 hover:border-[#0f2342] text-sm font-bold cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#0f2342]" />
                <span>{isAr ? 'طلب سعر بالكمية' : 'Devis volume (B2B)'}</span>
              </button>
            </div>

            {/* Promises */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#fe3106]" />
                <span>Livraison partout au Maroc</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Facture incluse</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Description & Caractéristiques */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8">
          <div className="flex gap-4 border-b border-gray-200 mb-6">
            <button
              type="button"
              onClick={() => setTab('desc')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                tab === 'desc'
                  ? 'border-[#fe3106] text-[#fe3106]'
                  : 'border-transparent text-gray-500 hover:text-[#141617]'
              }`}
            >
              {isAr ? 'الوصف الكامل' : 'Description'}
            </button>
            <button
              type="button"
              onClick={() => setTab('specs')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                tab === 'specs'
                  ? 'border-[#fe3106] text-[#fe3106]'
                  : 'border-transparent text-gray-500 hover:text-[#141617]'
              }`}
            >
              {isAr ? 'المواصفات التقنية والأبعاد' : 'Informations complémentaires & Dimensions'}
            </button>
          </div>

          {tab === 'desc' ? (
            <div className="space-y-3 text-sm text-gray-700 leading-relaxed max-w-3xl">
              <p>{isAr ? product.descriptionAr : product.description}</p>
              {product.includesWallBracket && (
                <p className="font-semibold text-emerald-700">
                  ✓ {isAr ? 'يشمل الحامل الجداري ومقياس الضغط.' : 'Support mural de fixation inclus dans la boîte.'}
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <table className="w-full border border-gray-200 rounded-xl overflow-hidden">
                <tbody>
                  <tr className="border-b bg-gray-50">
                    <td className="p-3 font-semibold text-gray-700">Agent extincteur</td>
                    <td className="p-3">{product.specs.agent}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold text-gray-700">Capacité</td>
                    <td className="p-3">{product.specs.capacity}</td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-3 font-semibold text-gray-700">Pression de service</td>
                    <td className="p-3">{product.specs.workingPressure}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-700">Norme</td>
                    <td className="p-3 font-bold text-[#0f2342]">{product.specs.norm}</td>
                  </tr>
                </tbody>
              </table>

              <table className="w-full border border-gray-200 rounded-xl overflow-hidden">
                <tbody>
                  <tr className="border-b bg-gray-50">
                    <td className="p-3 font-semibold text-gray-700">Hauteur</td>
                    <td className="p-3">{product.dimensions.height}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-semibold text-gray-700">Diamètre / Largeur</td>
                    <td className="p-3">{product.dimensions.diameterOrWidth}</td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-3 font-semibold text-gray-700">Poids total</td>
                    <td className="p-3">{product.dimensions.weight}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-700">Température d’utilisation</td>
                    <td className="p-3">{product.specs.operatingTemp}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Related */}
        <div>
          <h2 className="text-2xl font-extrabold text-[#141617] mb-5">
            {isAr ? 'منتجات مشابهة' : 'Produits similaires'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
