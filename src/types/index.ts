export type ProductCategory = 'blend' | 'pure' | 'flower' | 'set';

export interface ProductVariant {
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  category: ProductCategory;
  chip: string;
  title: string;
  description: string;
  note: string;
  jar: string;
  macro: string;
  variants: ProductVariant[];
}

export interface CatalogTab {
  id: 'all' | ProductCategory;
  label: string;
  count: number;
}

export interface HistoryStep {
  year: string;
  title: string;
  text: string;
  image: string;
}

export interface SaltKind {
  title: string;
  text: string;
  image: string;
  cta: string;
}

export type SocialId = 'vk' | 'telegram' | 'pinterest';

export interface Social {
  id: SocialId;
  title: string;
  text: string;
  handle: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface QuestionPayload {
  name: string;
  email: string;
  phone: string;
  question: string;
}
