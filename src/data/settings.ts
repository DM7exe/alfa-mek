import { DELIVERY_FEE_MAD, FREE_DELIVERY_CITY, sameCity } from './products';

/** Frais de livraison et ville gratuite, réglés depuis la page /admin. */
export type DeliverySettings = {
  deliveryFee: number;
  /** Ville où la livraison est gratuite. Chaîne vide = aucune ville gratuite. */
  freeCity: string;
};

export const DEFAULT_DELIVERY: DeliverySettings = {
  deliveryFee: DELIVERY_FEE_MAD,
  freeCity: FREE_DELIVERY_CITY,
};

/** 0 DH dans la ville gratuite, sinon le tarif réglé dans l’admin. */
export const deliveryFeeFor = (city: string, settings: DeliverySettings): number =>
  settings.freeCity.trim().length > 0 && sameCity(city, settings.freeCity)
    ? 0
    : settings.deliveryFee;

/** Nettoie la réponse du serveur et retombe sur les valeurs par défaut. */
export const readDeliverySettings = (raw: unknown): DeliverySettings => {
  if (!raw || typeof raw !== 'object') return DEFAULT_DELIVERY;
  const value = raw as { deliveryFee?: unknown; freeCity?: unknown };
  const fee = Number(value.deliveryFee);
  const freeCity = typeof value.freeCity === 'string' ? value.freeCity : DEFAULT_DELIVERY.freeCity;
  return {
    deliveryFee: Number.isFinite(fee) && fee >= 0 ? fee : DEFAULT_DELIVERY.deliveryFee,
    freeCity,
  };
};
