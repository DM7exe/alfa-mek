import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Lock, LogOut, Package, RefreshCw, Save, ShieldCheck, Trash2, Truck } from 'lucide-react';
import { MOROCCAN_CITIES, PRODUCTS } from '../data/products';
import { ADMIN_PW_KEY } from './LoginPage';

const STATUSES = ['recue', 'confirmee', 'preparation', 'expediee', 'livree'] as const;
type Status = (typeof STATUSES)[number];

const LABELS: Record<Status, string> = {
  recue: 'Reçue',
  confirmee: 'Confirmée',
  preparation: 'En préparation',
  expediee: 'Expédiée',
  livree: 'Livrée',
};

interface AdminOrder {
  ref: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  ice: string;
  address: string;
  items: string[];
  itemCount: number;
  totalHT: number;
  productsTTC: number;
  deliveryFee: number;
  totalTTC: number;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

interface Draft {
  priceHT: string;
  stock: string;
}

const formatDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('fr-MA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const readSession = (): string => {
  try {
    return sessionStorage.getItem(ADMIN_PW_KEY) || '';
  } catch {
    return '';
  }
};

export const AdminOrdersPage: React.FC = () => {
  const [password, setPassword] = useState(readSession);
  const [tab, setTab] = useState<'orders' | 'products' | 'settings'>('orders');
  const [feeDraft, setFeeDraft] = useState('40');
  const [freeCityDraft, setFreeCityDraft] = useState('Meknès');
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [openRef, setOpenRef] = useState('');
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loggedIn = password.length > 0;

  const loadOrders = async (pass: string) => {
    if (!pass) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/orders', {
        headers: { 'x-admin-password': pass },
      });
      if (res.status === 401) {
        setError('Mot de passe incorrect.');
        setOrders([]);
        setPassword('');
        try {
          sessionStorage.removeItem(ADMIN_PW_KEY);
        } catch {
          // ignore
        }
      } else if (!res.ok) {
        setError('Impossible de charger les commandes.');
      } else {
        const data = (await res.json().catch(() => null)) as
          | { ok?: boolean; orders?: AdminOrder[] }
          | null;
        setOrders(data?.orders || []);
      }
    } catch {
      setError('Problème de connexion.');
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/products');
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; products?: { slug: string; priceHT: number | null; stock: number | null }[] }
        | null;
      const overrides = new Map((data?.products || []).map((item) => [item.slug, item]));
      const next: Record<string, Draft> = {};
      PRODUCTS.forEach((product) => {
        const override = overrides.get(product.slug);
        next[product.id] = {
          priceHT: String(override?.priceHT ?? product.priceHT ?? 0),
          stock: String(override?.stock ?? product.stock ?? 0),
        };
      });
      setDrafts(next);
    } catch {
      setError('Impossible de charger les produits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loggedIn) void loadOrders(password);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tab === 'products') void loadProducts();
    if (tab === 'settings') void loadSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const loadSettings = async () => {
    setError('');
    try {
      const res = await fetch('/api/settings');
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; settings?: { deliveryFee?: number; freeCity?: string } }
        | null;
      if (!data?.ok || !data.settings) {
        setError('Impossible de charger les frais de livraison.');
        return;
      }
      setFeeDraft(String(data.settings.deliveryFee ?? 40));
      setFreeCityDraft(data.settings.freeCity ?? '');
    } catch {
      setError('Problème de connexion.');
    }
  };

  const saveSettings = async () => {
    const deliveryFee = Number(feeDraft);
    if (!Number.isFinite(deliveryFee) || deliveryFee < 0) {
      setError('Frais de livraison invalides. Entrez un nombre positif.');
      return;
    }
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ deliveryFee, freeCity: freeCityDraft }),
      });
      if (!res.ok) {
        setError(res.status === 401 ? 'Mot de passe incorrect.' : 'La sauvegarde a échoué.');
        return;
      }
      setMessage(
        freeCityDraft.trim()
          ? `Livraison enregistrée : ${deliveryFee} MAD, gratuite à ${freeCityDraft}.`
          : `Livraison enregistrée : ${deliveryFee} MAD partout.`
      );
    } catch {
      setError('Problème de connexion.');
    }
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(ADMIN_PW_KEY);
    } catch {
      // ignore
    }
    setPassword('');
    setOrders([]);
    setMessage('');
    setError('');
  };

  const updateStatus = async (order: AdminOrder, status: Status) => {
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/status', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ ref: order.ref, status }),
      });
      if (!res.ok) {
        setError('La mise à jour a échoué.');
        return;
      }
      setOrders((prev) =>
        prev.map((item) =>
          item.ref === order.ref ? { ...item, status, updatedAt: new Date().toISOString() } : item
        )
      );
      setMessage(`Statut de ${order.ref} mis à jour.`);
    } catch {
      setError('Problème de connexion.');
    }
  };

  const removeOrder = async (order: AdminOrder) => {
    if (!window.confirm(`Supprimer la commande ${order.ref} ?`)) return;
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/delete', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ ref: order.ref }),
      });
      if (!res.ok) {
        setError('La suppression a échoué.');
        return;
      }
      setOrders((prev) => prev.filter((item) => item.ref !== order.ref));
      setMessage(`Commande ${order.ref} supprimée.`);
    } catch {
      setError('Problème de connexion.');
    }
  };

  const saveProduct = async (productId: string, slug: string) => {
    const draft = drafts[productId];
    if (!draft) return;
    const priceHT = Number(draft.priceHT);
    const stock = Number(draft.stock);
    if (!Number.isFinite(priceHT) || priceHT < 0) {
      setError('Prix invalide.');
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError('Stock invalide. Entrez un nombre entier.');
      return;
    }
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/product', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ slug, priceHT, stock }),
      });
      if (!res.ok) {
        setError('La sauvegarde a échoué.');
        return;
      }
      const product = PRODUCTS.find((item) => item.id === productId);
      if (product) {
        product.priceHT = priceHT;
        product.stock = stock;
      }
      setMessage(`Produit « ${product?.name || slug} » mis à jour.`);
    } catch {
      setError('Problème de connexion.');
    }
  };

  const changeDraft = (id: string, field: keyof Draft, value: string) => {
    setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  if (!loggedIn) {
    return (
      <div className="bg-[#f9f9fb] py-16 min-h-screen">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm space-y-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#141617]">Espace admin</h1>
            <p className="text-sm text-gray-600">Connectez-vous pour gérer les commandes.</p>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white font-bold text-sm"
            >
              <Lock className="w-4 h-4" />
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9fb] py-12 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#fe3106]" />
              <h1 className="text-2xl font-extrabold text-[#141617]">Admin — ALFA MEK</h1>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                tab === 'orders' ? 'bg-[#fe3106] text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              <RefreshCw className="w-4 h-4" />
              Commandes
            </button>
            <button
              type="button"
              onClick={() => setTab('products')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                tab === 'products' ? 'bg-[#fe3106] text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Package className="w-4 h-4" />
              Produits
            </button>
            <button
              type="button"
              onClick={() => setTab('settings')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                tab === 'settings' ? 'bg-[#fe3106] text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Truck className="w-4 h-4" />
              Livraison
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}
          {message && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
              {message}
            </div>
          )}
        </div>

        {tab === 'orders' ? (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center justify-between">
              <h2 className="font-bold text-lg text-[#141617]">Commandes ({orders.length})</h2>
              <button
                type="button"
                onClick={() => void loadOrders(password)}
                className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Actualiser
              </button>
            </div>
            {orders.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">Aucune commande.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {orders.map((order) => {
                  const open = openRef === order.ref;
                  return (
                  <div key={order.ref} className="p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-extrabold text-[#141617]">{order.ref}</div>
                        <div className="text-sm text-gray-700">
                          {order.name}
                          {order.company ? ` — ${order.company}` : ''}
                        </div>
                        <div className="text-xs text-gray-500">
                          {order.phone} • {order.city || 'Maroc'} • {order.itemCount} article(s)
                        </div>
                        <div className="text-xs text-gray-500">
                          {formatDate(order.createdAt)} · {order.totalTTC.toLocaleString('fr-MA')} MAD TTC
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenRef(open ? '' : order.ref)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:border-[#fe3106] cursor-pointer"
                        >
                          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          Détails
                        </button>
                        <select
                          value={order.status}
                          onChange={(e) => void updateStatus(order, e.target.value as Status)}
                          className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white focus:border-[#fe3106] focus:outline-none"
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {LABELS[status]}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => void removeOrder(order)}
                          aria-label="Supprimer"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-gray-300 text-gray-500 hover:text-red-600 hover:border-red-300 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {open && (
                      <div className="rounded-2xl border border-gray-200 bg-[#f9f9fb] p-4 space-y-4 text-sm">
                        <div>
                          <div className="text-xs font-bold text-gray-500 uppercase mb-2">Client</div>
                          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-gray-700">
                            <div><span className="text-gray-500">Nom : </span>{order.name || '—'}</div>
                            <div><span className="text-gray-500">Entreprise : </span>{order.company || '—'}</div>
                            <div>
                              <span className="text-gray-500">Téléphone : </span>
                              <a href={`tel:${order.phone}`} className="text-[#fe3106] font-bold">{order.phone || '—'}</a>
                            </div>
                            <div>
                              <span className="text-gray-500">Email : </span>
                              {order.email ? (
                                <a href={`mailto:${order.email}`} className="text-[#fe3106] font-bold break-all">{order.email}</a>
                              ) : '—'}
                            </div>
                            <div><span className="text-gray-500">ICE : </span>{order.ice || '—'}</div>
                            <div><span className="text-gray-500">Ville : </span>{order.city || '—'}</div>
                            <div className="sm:col-span-2"><span className="text-gray-500">Adresse : </span>{order.address || '—'}</div>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-gray-500 uppercase mb-2">Articles ({order.itemCount})</div>
                          {order.items.length === 0 ? (
                            <div className="text-gray-500">Aucun article enregistré.</div>
                          ) : (
                            <ul className="space-y-1 text-gray-700 list-disc pl-5">
                              {order.items.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="border-t border-gray-200 pt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-gray-700">
                          <div className="flex justify-between sm:justify-start sm:gap-2"><span className="text-gray-500">Total HT :</span> {order.totalHT.toLocaleString('fr-MA')} MAD</div>
                          <div className="flex justify-between sm:justify-start sm:gap-2"><span className="text-gray-500">Produits TTC (TVA 20%) :</span> {order.productsTTC.toLocaleString('fr-MA')} MAD</div>
                          <div className="flex justify-between sm:justify-start sm:gap-2"><span className="text-gray-500">Livraison :</span> {order.deliveryFee > 0 ? `${order.deliveryFee.toLocaleString('fr-MA')} MAD` : 'Gratuite'}</div>
                          <div className="flex justify-between sm:justify-start sm:gap-2 font-extrabold text-[#141617]"><span className="text-gray-500 font-normal">Total à payer :</span> {order.totalTTC.toLocaleString('fr-MA')} MAD</div>
                        </div>
                        <div className="text-xs text-gray-500">Créée : {formatDate(order.createdAt)} · Mise à jour : {formatDate(order.updatedAt)}</div>
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : tab === 'products' ? (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center justify-between">
              <h2 className="font-bold text-lg text-[#141617]">Produits ({PRODUCTS.length})</h2>
              <button
                type="button"
                onClick={() => void loadProducts()}
                className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Recharger
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {PRODUCTS.map((product) => {
                const draft = drafts[product.id] || {
                  priceHT: String(product.priceHT),
                  stock: String(product.stock ?? 0),
                };
                return (
                  <div key={product.id} className="p-4 flex flex-wrap items-center gap-3">
                    <div className="flex-1 min-w-[180px]">
                      <div className="font-bold text-sm text-[#141617]">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.slug}</div>
                    </div>
                    <label className="flex items-center gap-2 text-xs text-gray-600">
                      Prix HT
                      <input
                        type="number"
                        min={0}
                        value={draft.priceHT}
                        onChange={(e) => changeDraft(product.id, 'priceHT', e.target.value)}
                        className="w-24 px-2 py-1.5 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                      />
                    </label>
                    <label className="flex items-center gap-2 text-xs text-gray-600">
                      Stock
                      <input
                        type="number"
                        min={0}
                        value={draft.stock}
                        onChange={(e) => changeDraft(product.id, 'stock', e.target.value)}
                        className="w-20 px-2 py-1.5 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => void saveProduct(product.id, product.slug)}
                      className="px-4 py-2 rounded-lg bg-[#fe3106] hover:bg-[#e02401] text-white text-xs font-bold cursor-pointer"
                    >
                      Enregistrer
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden max-w-2xl">
            <div className="p-5 border-b">
              <h2 className="font-bold text-lg text-[#141617]">Frais de livraison</h2>
              <p className="text-xs text-gray-500 mt-1">
                Ces deux valeurs s’appliquent tout de suite au panier et aux CGV.
              </p>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Frais de livraison (MAD, hors TVA)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={feeDraft}
                  onChange={(e) => setFeeDraft(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Ville où la livraison est gratuite
                </label>
                <select
                  value={freeCityDraft}
                  onChange={(e) => setFreeCityDraft(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:border-[#fe3106] focus:outline-none"
                >
                  <option value="">Aucune ville gratuite</option>
                  {MOROCCAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-3 rounded-xl bg-[#f9f9fb] border border-gray-200 text-xs text-gray-600">
                Aperçu : livraison{' '}
                <strong>{freeCityDraft.trim() ? `gratuite à ${freeCityDraft}` : 'payante partout'}</strong>{' '}
                — {' '}
                <strong>{Number(feeDraft) >= 0 && feeDraft !== '' ? `${Number(feeDraft)} MAD` : '—'}</strong>{' '}
                dans les autres villes.
              </div>
              <button
                type="button"
                onClick={() => void saveSettings()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white text-sm font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
