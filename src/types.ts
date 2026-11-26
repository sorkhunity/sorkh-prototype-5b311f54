export type MaterialCategory = 'stone_ceramic' | 'wood_parquet' | 'faucets' | 'paint_coating' | 'lighting' | 'furniture_decor';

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
}

export interface Project {
  id: string;
  title: string;
  style: 'modern_organic' | 'warm_minimal' | 'classic_nature' | 'nordic_wood';
  location: string;
  year: string;
  area: string; // e.g. "۱۸۰ متر مربع"
  roomType: 'living' | 'kitchen' | 'bedroom' | 'bathroom' | 'balcony';
  image: string;
  gallery: string[];
  description: string;
  fullDescription: string;
  client: string;
  features: string[];
  materialsUsed: string[];
}

export const MATERIAL_CATEGORY_LABELS: Record<MaterialCategory, string> = {
  stone_ceramic: 'سنگ و سرامیک',
  wood_parquet: 'چوب و پارکت',
  faucets: 'شیرآلات',
  paint_coating: 'رنگ و پوشش',
  lighting: 'نورپردازی',
  furniture_decor: 'مبلمان و دکور',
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
