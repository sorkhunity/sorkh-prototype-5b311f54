export type MaterialCategory = 'wood' | 'fabric' | 'stone' | 'metal' | 'ceramic';

export const MATERIAL_CATEGORIES: { id: MaterialCategory; label: string }[] = [
  { id: 'wood', label: 'چوب طبیعی و ترمووود' },
  { id: 'fabric', label: 'پارچه‌های کتان و مخمل' },
  { id: 'stone', label: 'سنگ‌های طبیعی و مرمر' },
  { id: 'metal', label: 'فلزات برنجی و مشکی' },
  { id: 'ceramic', label: 'سرامیک و سفال دست‌ساز' },
];

export interface MaterialItem {
  id: string;
  name: string;
  category: MaterialCategory;
  origin: string;
  description: string;
  image: string;
  textureNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  style: string;
  image: string;
  description: string;
  area: string;
  designer: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  room: string;
  rating: number;
  inStock: boolean;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export const ROOM_LABELS: Record<string, string> = {
  all: 'همه فضاها',
  living: 'نشیمن و پذیرایی',
  bedroom: 'اتاق خواب',
  dining: 'ناهارخوری',
  decor: 'دکوراتیو و روشنایی',
};
