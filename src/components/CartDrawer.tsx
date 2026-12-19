import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductVisual } from './ProductVisual';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateQty,
    removeFromCart,
    cartTotalHT,
  } = useApp();

  if (!cartDrawerOpen) return null;

  const isAr = lang === 'ar';
  const tva = Math.round(cartTotalHT * 0.2 * 100) / 100;
  const totalTTC = cartTotalHT + tva;

  return (
    <div className="fixed inset-0 z-50 flex justify-end no-print">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between bg-[#141617] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#fe3106]" />
            <h2 className="font-bold text-lg">
              {isAr ? 'سلة المشتريات' : 'Votre Panier'} ({cart.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Banner */}
        <div className="px-5 py-2.5 bg-emerald-50 border-b border-emerald-100 text-xs text-emerald-800 flex items-center gap-2 font-medium">
          <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            {isAr
              ? 'التوصيل إلى جميع مدن المغرب — الثمن والمدة في عرض السعر'
              : 'Livraison partout au Maroc — prix et délai confirmés dans le devis'}
          </span>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium mb-4">
                {isAr ? 'سلتك فارغة حالياً.' : 'Votre panier est actuellement vide.'}
              </p>
              <Link
                to="/boutique"
                onClick={() => setCartDrawerOpen(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#fe3106] text-white text-sm font-bold"
              >
                {isAr ? 'تصفح المتجر' : 'Découvrir la Boutique'}
              </Link>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3 p-3 rounded-xl border border-gray-100 bg-[#f9f9fb]"
              >
                <div className="w-16 h-16 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                  <ProductVisual
                    type={product.visualType}
                    imageUrl={product.imageUrl}
                    name={product.name}
                    className="w-14 h-14"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/produit/${product.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="text-sm font-bold text-[#141617] hover:text-[#fe3106] line-clamp-1"
                  >
                    {isAr ? product.nameAr : product.name}
                  </Link>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {product.priceHT.toLocaleString('fr-MA')} {isAr ? 'د.م. HT' : 'MAD HT'}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="p-1.5 hover:text-[#fe3106] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, quantity + 1)}
                        className="p-1.5 hover:text-[#fe3106] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#141617]">
                        {(product.priceHT * quantity).toLocaleString('fr-MA')} DH
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-gray-400 hover:text-red-600 p-1 cursor-pointer"
                        aria-label="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>{isAr ? 'المجموع بدون ضريبة (HT)' : 'Sous-total HT'}</span>
                <span className="font-semibold">{cartTotalHT.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{isAr ? 'الضريبة (TVA 20%)' : 'TVA (20%)'}</span>
                <span className="font-semibold">{tva.toLocaleString('fr-MA')} MAD</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#141617] pt-1.5 border-t border-gray-200">
                <span>{isAr ? 'المجموع شامل الضريبة (TTC)' : 'Total TTC'}</span>
                <span className="text-[#fe3106]">{totalTTC.toLocaleString('fr-MA')} MAD</span>
              </div>
            </div>

            <Link
              to="/panier"
              onClick={() => setCartDrawerOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold shadow-sm transition-colors"
            >
              {isAr ? 'إتمام الطلب والدفع' : 'Commander & Passer à la caisse'}
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
};
