export type MaterialCategory = 'stone_ceramic' | 'wood_parquet' | 'faucets' | 'paint_coating' | 'lighting' | 'furniture_decor' | 'wood' | 'stone' | 'fabric' | 'paint' | 'hardware';

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  price: number; // Toman
  unit: string;
  image: string;
  description: string;
  inStock: boolean;
  rating: number;
  brand?: string;
}

export interface Project {
  id: string;
  title: string;
  style: 'modern_organic' | 'warm_minimal' | 'classic_nature' | 'nordic_wood' | string;
  location: string;
  year: string;
  area: string; // e.g. "۱۸۰ متر مربع"
  roomType: 'living' | 'kitchen' | 'bedroom' | 'bathroom' | 'balcony' | string;
  image: string;
  gallery: string[];
  description: string;
  fullDescription: string;
  client: string;
  features: string[];
  materialsUsed: string[];
  roomSuitability?: string;
  rooms?: string[];
}

export const MATERIAL_CATEGORY_LABELS: Record<string, string> = {
  stone_ceramic: 'سنگ و سرامیک',
  wood_parquet: 'چوب و پارکت',
  faucets: 'شیرآلات',
  paint_coating: 'رنگ و پوشش',
  lighting: 'نورپردازی',
  furniture_decor: 'مبلمان و دکور',
  wood: 'چوب و ترموود',
  stone: 'سنگ و سرامیک',
  fabric: 'پارچه و پرده',
  paint: 'رنگ و پوشش',
  hardware: 'یراق‌آلات',
};

export const PROJECT_STYLE_LABELS: Record<string, string> = {
  modern_organic: 'مدرن ارگانیک',
  warm_minimal: 'مینیمال گرم',
  classic_nature: 'کلاسیک طبیعی',
  nordic_wood: 'اسکاندیناوی چوبی',
};

export const ROOM_LABELS: Record<string, string> = {
  living: 'نشیمن و پذیرایی',
  kitchen: 'آشپزخانه مدرن',
  bedroom: 'اتاق خواب اصلی',
  bathroom: 'سرویس و حمام',
  balcony: 'تراس و فضای باز',
};

export function normalizePersian(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ۀ/g, 'ه')
    .replace(/ة/g, 'ه')
    .replace(/آ/g, 'ا')
    .trim();
}
