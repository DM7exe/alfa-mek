/**
 * Brand, contact and WhatsApp settings for ALFA MEK.
 * Change the values here: they update the navbar, footer, catalogue and contact page.
 */
export const SITE = {
  name: 'ALFA MEK',
  tagline: {
    fr: 'Sécurité Incendie Maroc',
    ar: 'السلامة من الحرائق بالمغرب',
  },
  phone: '+212661659838',
  phoneDisplay: '+212 (0) 661 65 98 38',
  email: 'medaminechhilif15@gmail.com',
  address: '7, Lot Mdarhra, Derb El Mahjoub, Zitoune — 50000 Meknès, Maroc',
  /** Identifiants légaux affichés dans les CGV et les mentions légales. */
  legal: {
    ice: '',
    rc: '',
    patente: '',
  },
} as const;

/** Pre-filled WhatsApp message, in the language shown on the site. */
const waMessage = (lang: string): string =>
  lang === 'ar'
    ? 'السلام عليكم ALFA MEK، أريد عرض سعر لطفايات حريق مطابقة للمعايير المغربية NM 21.9.013-015. المرجو إرسال الأثمنة ومدة التسليم. شكراً.'
    : 'Bonjour ALFA MEK ! Je souhaite un devis pour des extincteurs conformes aux normes NM 21.9.013-015. Merci de m’envoyer vos prix et vos délais de livraison.';

/** WhatsApp click-to-chat link with a custom message. */
export const waLinkText = (text: string): string =>
  `https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

/** WhatsApp click-to-chat link for the shop number, ready to use in href. */
export const waLink = (lang: string): string => waLinkText(waMessage(lang));

/** Everything the customer sends from the site goes to this inbox. */
export const ORDERS_EMAIL = 'medaminechhilif15@gmail.com';

export type OrderPayload = {
  kind: 'devis' | 'commande';
  ref: string;
  name: string;
  company?: string;
  phone: string;
  email: string;
  city?: string;
  ice?: string;
  subject?: string;
  details?: string;
  items?: string[];
  totalHT?: number;
  totalTTC?: number;
  /** Frais de livraison (hors TVA). */
  deliveryFee?: number;
  /** Total TTC des produits + livraison. */
  totalToPay?: number;
};

/**
 * FormSubmit (gratuit, sans clé API) : envoie l’email depuis le navigateur du client.
 * Le serveur ne peut pas le faire car FormSubmit exige l’en-tête Origin du site.
 */
const sendFormSubmitEmail = async (p: OrderPayload): Promise<boolean> => {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${ORDERS_EMAIL}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        _subject: `${p.kind === 'commande' ? 'Commande' : 'Devis'} ${p.ref} — ${p.name}`,
        _template: 'table',
        _captcha: 'false',
        ...(p.email ? { _replyto: p.email } : {}),
        Type: p.kind === 'commande' ? 'Commande' : 'Devis',
        Reference: p.ref,
        Nom: p.name,
        Entreprise: p.company || '',
        Telephone: p.phone,
        Email: p.email || '',
        Ville: p.city || '',
        ICE: p.ice || '',
        Adresse: p.details || '',
        Objet: p.subject || '',
        Details: p.details || '',
        Articles: (p.items || []).join('\n'),
        'Total HT': p.totalHT ? `${p.totalHT} MAD` : '',
        'Total TTC': p.totalTTC ? `${p.totalTTC} MAD` : '',
        Livraison:
          p.kind === 'commande' ? (p.deliveryFee ? `${p.deliveryFee} MAD` : 'Gratuite') : '',
        'Total a payer': p.kind === 'commande' && p.totalToPay ? `${p.totalToPay} MAD` : '',
      }),
    });
    if (!res.ok) return false;
    const body = (await res.json().catch(() => null)) as { success?: unknown } | null;
    return String(body?.success) === 'true';
  } catch {
    return false;
  }
};

/**
 * Sends a quote request or an order to the site server, which emails it to ORDERS_EMAIL.
 * Returns true when the server accepted it.
 */
export const sendOrder = async (payload: OrderPayload): Promise<boolean> => {
  try {
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => null)) as
      | { ok?: boolean; emailSent?: boolean }
      | null;
    if (data?.ok !== true) return false;
    // Le serveur n’a pas pu envoyer l’email (pas de clé Resend/Brevo) : FormSubmit prend le relais.
    if (data.emailSent !== true) {
      await sendFormSubmitEmail(payload);
    }
    return true;
  } catch {
    return false;
  }
};
