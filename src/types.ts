export type Lang = 'fr' | 'ar';

export type ProductCategory =
  | 'poudre'
  | 'co2'
  | 'eau'
  | 'ria'
  | 'detection'
  | 'voirie'
  | 'signalisation'
  | 'accessoires';

export type FireClass = 'A' | 'B' | 'C' | 'E' | 'F';

export type VisualType =
  | 'ext-poudre-2'
  | 'ext-poudre-6'
  | 'ext-poudre-9'
  | 'ext-poudre-50'
  | 'ext-co2-2'
  | 'ext-co2-5'
  | 'ext-eau-6'
  | 'ext-eau-9'
  | 'fire-ball'
  | 'car-kit'
  | 'ria-dn25'
  | 'ria-cabinet'
  | 'pia-unit'
  | 'smoke-detector'
  | 'fm200-system'
  | 'hydrant-dn100'
  | 'hydrant-dn150'
  | 'fire-hose'
  | 'sandbox-100l'
  | 'sign-evac'
  | 'sign-ext'
  | 'bracket-cabinet';

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  shortDesc: string;
  shortDescAr: string;
  category: ProductCategory;
  categoryLabel: string;
  categoryLabelAr: string;
  priceHT: number;
  oldPriceHT?: number;
  stock?: number;
  badge?: 'Conforme NM' | 'Promo -25%' | 'Best-seller' | 'Nouveau';
  fireClasses: FireClass[];
  certifications: string[];
  visualType: VisualType;
  imageUrl?: string;
  featured?: boolean;
  dimensions: {
    height: string;
    diameterOrWidth: string;
    weight: string;
  };
  specs: {
    agent: string;
    capacity: string;
    workingPressure: string;
    operatingTemp: string;
    dischargeTime: string;
    norm: string;
  };
  description: string;
  descriptionAr: string;
  includesWallBracket?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface TrainingCourse {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  duration: string;
  audience: string;
  audienceAr: string;
  maxParticipants: number;
  pricePerGroupHT: number;
  objectives: string[];
  objectivesAr: string[];
  certification: string;
}

export interface FaqItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  titleAr: string;
  date: string;
  readTime: string;
  tag: string;
  excerpt: string;
  excerptAr: string;
  content: string[];
}
