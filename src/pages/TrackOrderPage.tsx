import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Package,
  PackageCheck,
  Search,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { waLinkText } from '../data/site';
import { readLastOrder } from '../data/lastOrder';

const STEPS = ['recue', 'confirmee', 'preparation', 'expediee', 'livree'] as const;
type Step = (typeof STEPS)[number];

const LABELS = {
  fr: {
    recue: 'Commande reçue',
    confirmee: 'Confirmée',
    preparation: 'En préparation',
    expediee: 'Expédiée',
    livree: 'Livrée',
  },
  ar: {
    recue: 'تم استلام الطلب',
    confirmee: 'تم التأكيد',
    preparation: 'قيد التحضير',
    expediee: 'تم الإرسال',
    livree: 'تم التوصيل',
  },
} as const;

interface TrackedOrder {
  city: string;
  status: Step;
  statusLabel: string;
  createdAt: string;
  updatedAt: string;
}

const formatDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('fr-MA', { day: '2-digit', month: 'long', year: 'numeric' });
};

export const TrackOrderPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const labels = isAr ? LABELS.ar : LABELS.fr;

  const [params] = useSearchParams();
  const [phone, setPhone] = useState(
    () => params.get('phone') || readLastOrder()?.phone || localStorage.getItem('alfamek_track_phone') || ''
  );
  const [order, setOrder] = useState<TrackedOrder | null>(() => {
    try {
      const raw = localStorage.getItem('alfamek_track_order');
      return raw ? (JSON.parse(raw) as TrackedOrder) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = async (orderPhone: string, silent = false) => {
    if (orderPhone.replace(/\D/g, '').length < 6) {
      setError(
        isAr
          ? 'أدخل رقم الهاتف الذي استعملته في الطلب.'
          : 'Entrez le téléphone utilisé pour la commande.'
      );
      return;
    }
    try {
      localStorage.setItem('alfamek_track_phone', orderPhone);
    } catch {
      // ignore
    }
    if (!silent) {
      setLoading(true);
      setError('');
      setOrder(null);
    }
    try {
      const res = await fetch(`/api/track?phone=${encodeURIComponent(orderPhone)}`);
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; order?: TrackedOrder }
        | null;
      if (!res.ok || !data?.ok || !data.order) {
        if (!silent) {
          setError(
            isAr
              ? 'ما لقيناش طلب بهاد الرقم. تحقق من الهاتف.'
              : 'Aucune commande trouvée avec ce numéro. Vérifiez le téléphone.'
          );
        }
      } else {
        setOrder(data.order);
        try {
          localStorage.setItem('alfamek_track_phone', orderPhone);
          localStorage.setItem('alfamek_track_order', JSON.stringify(data.order));
        } catch {
          // ignore
        }
      }
    } catch {
      if (!silent) {
        setError(
          isAr ? 'مشكل في الاتصال. عاود المحاولة.' : 'Problème de connexion. Réessayez.'
        );
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    const initialPhone = params.get('phone') || readLastOrder()?.phone || localStorage.getItem('alfamek_track_phone');
    if (initialPhone) {
      setPhone(initialPhone);
      void search(initialPhone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mise à jour automatique du statut sans F5 (toutes les 10 s).
  useEffect(() => {
    if (!order || !phone || order.status === 'livree') return;
    const id = window.setInterval(() => {
      void search(phone, true);
    }, 10000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order?.status, phone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void search(phone);
  };

  const currentIndex = order ? STEPS.indexOf(order.status) : -1;
  const waText = order
    ? isAr
      ? 'السلام عليكم، بخصوص طلبي.'
      : 'Bonjour ALFA MEK, au sujet de ma commande.'
    : '';

  return (
    <div className="bg-[#f9f9fb] py-12 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center mx-auto">
              <Truck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141617]">
              {isAr ? 'تتبع الطلب' : 'Suivre ma commande'}
            </h1>
            <p className="text-sm text-gray-600 max-w-xl mx-auto">
              {isAr
                ? 'أدخل رقم الهاتف الذي كتبته في الطلب باش تشوف حالة التوصيل.'
                : 'Entrez le numéro de téléphone indiqué lors de la commande pour savoir où en est votre livraison.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {isAr ? 'الهاتف' : 'Téléphone'}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+212 6 XX XX XX XX"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
              />
            </div>
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:opacity-60 text-white font-extrabold text-sm cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {loading
                  ? isAr
                    ? 'جاري البحث...'
                    : 'Recherche...'
                  : isAr
                    ? 'تتبع الطلب'
                    : 'Suivre'}
              </button>
            </div>
          </form>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {order && (
            <div className="space-y-6 pt-2">
              <ol className="space-y-0">
                {STEPS.map((step, index) => {
                  const done = currentIndex >= 0 && index <= currentIndex;
                  const active = index === currentIndex;
                  const Icon =
                    step === 'recue'
                      ? Package
                      : step === 'confirmee'
                        ? CheckCircle2
                        : step === 'preparation'
                          ? Clock
                          : step === 'expediee'
                            ? Truck
                            : PackageCheck;
                  return (
                    <li key={step} className="flex items-start gap-3 pb-6 last:pb-0 relative">
                      {index < STEPS.length - 1 && (
                        <span
                          className={`absolute top-9 start-[15px] w-0.5 h-full -z-0 ${
                            done ? 'bg-emerald-500' : 'bg-gray-200'
                          }`}
                        />
                      )}
                      <span
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-400'
                        } ${active ? 'ring-4 ring-emerald-100' : ''}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="pt-1.5 flex-1">
                        <span
                          className={`block text-sm font-bold ${
                            done ? 'text-[#141617]' : 'text-gray-400'
                          }`}
                        >
                          {labels[step]}
                        </span>
                        {active && (
                          <span className="block text-xs text-emerald-600 font-semibold mt-0.5">
                            {isAr ? 'الحالة الحالية' : 'Statut actuel'}
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#f9f9fb] p-4 rounded-2xl border border-gray-100">
                <div>
                  <div className="text-xs text-gray-500 font-semibold">
                    {isAr ? 'المدينة' : 'Ville'}
                  </div>
                  <div className="font-bold text-[#141617]">{order.city || 'Maroc'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold">
                    {isAr ? 'التاريخ' : 'Date'}
                  </div>
                  <div className="font-semibold text-[#141617]">{formatDate(order.createdAt)}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t">
                <a
                  href={waLinkText(waText)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isAr ? 'اتصل بنا على WhatsApp' : 'Contacter sur WhatsApp'}
                </a>
                <Link
                  to="/boutique"
                  className="px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm"
                >
                  {isAr ? 'العودة للمتجر' : 'Continuer vos achats'}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
