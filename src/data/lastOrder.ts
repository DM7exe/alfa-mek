/** Dernière commande confirmée, gardée sur l’appareil du client (survit au rafraîchissement). */
export type OrderLine = {
  name: string;
  nameAr: string;
  priceHT: number;
  quantity: number;
};

export type OrderSnapshot = {
  ref: string;
  ok: boolean;
  items: OrderLine[];
  totalHT: number;
  totalTTC: number;
  deliveryFee: number;
  totalToPay: number;
  customer: string;
  city: string;
  ice: string;
  phone: string;
  /** Champs ajoutés après la 1re version : optionnels pour les anciennes commandes. */
  company?: string;
  email?: string;
  address?: string;
  postalCode?: string;
  createdAt: string;
  /** Lien WhatsApp complet, pour le garder après un rafraîchissement. */
  waLink?: string;
};

const LAST_ORDER_KEY = 'alfamek_last_order_v1';

export const readLastOrder = (): OrderSnapshot | null => {
  try {
    const raw = localStorage.getItem(LAST_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OrderSnapshot> | null;
    if (!parsed || typeof parsed.ref !== 'string' || !Array.isArray(parsed.items)) return null;
    return parsed as OrderSnapshot;
  } catch {
    return null;
  }
};

export const saveLastOrder = (order: OrderSnapshot): void => {
  try {
    localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // stockage indisponible : la confirmation reste visible jusqu’au rafraîchissement
  }
};

export const clearLastOrder = (): void => {
  try {
    localStorage.removeItem(LAST_ORDER_KEY);
  } catch {
    // ignore
  }
};
