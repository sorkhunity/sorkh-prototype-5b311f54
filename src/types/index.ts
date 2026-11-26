export type MaterialCategory = 'wood' | 'fabric' | 'stone' | 'metal' | 'ceramics';

export interface Product {
  id: string;
  name: string;
  category: MaterialCategory;
  price: number;
  rating: number;
  image: string;
  description: string;
  colorName: string;
  texture: string;
  warmthScore: number;
}

export type ProjectItem = {
  id: string;
  title: string;
  location: string;
  style: string;
  image: string;
  description: string;
  details: string[];
};

export interface CartItem {
  product: Product;
  quantity: number;
}

export const CATEGORY_LABELS: Record<MaterialCategory, string> = {
  wood: 'چوب طبیعی و ترمو',
  fabric: 'پارچه‌های کتان و مخمل',
  stone: 'سنگ‌های معدنی و مرمر',
  metal: 'فلزات آبکاری شده',
  ceramics: 'سرامیک و کاشی دست‌ساز'
};
