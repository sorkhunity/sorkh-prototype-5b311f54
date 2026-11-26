export type MaterialCategory = 'flooring' | 'wall_covering' | 'lighting' | 'furniture' | 'decor';

export type DesignStyle = 'modern_warm' | 'minimalist' | 'classic_persian' | 'scandinavian';

export interface UserPersona {
  id: string;
  name: string;
  role: string;
  avatar: string;
  budgetStyle: string;
  description: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: MaterialCategory;
  style: DesignStyle;
  pricePerUnit: number;
  priceToman: number;
  unit: string;
  image: string;
  rating: number;
  ecoFriendly: boolean;
  durabilityScore: number;
  description: string;
}

export interface CartItem {
  material: MaterialItem;
  quantity: number;
}

export interface RoomDesign {
  id: string;
  name: string;
  dimensions: string;
  style: string;
  selectedMaterials: string[];
  budget: number;
}

export interface ProjectModel {
  id: string;
  personaId: string;
  title: string;
  clientName: string;
  propertyType: string;
  areaSqm: number;
  stylePreference: string;
  budgetTotal: number;
  spentBudget: number;
  status: 'draft' | 'designing' | 'budgeting' | 'ready' | 'active';
  notes: string;
  rooms: RoomDesign[];
  familyMembers?: string[];
  conflictScore?: number;
  aiRecommendation?: string;
  created_at?: string;
}

export const ROOM_LABELS: Record<string, string> = {
  living_room: 'پذیرایی و نشیمن',
  kitchen: 'آشپزخانه',
  bedroom: 'اتاق خواب مستر',
  bathroom: 'حمام و سرویس',
  balcony: 'بالکن و تراس'
};

export const STYLE_LABELS: Record<DesignStyle, string> = {
  modern_warm: 'مدرن گرم (چوب و بافت طبیعی)',
  minimalist: 'مینیمال روشن و خلوت',
  classic_persian: 'کلاسیک ایرانی معاصر',
  scandinavian: 'اسکاندیناوی و دلباز'
};

export const CATEGORY_LABELS: Record<MaterialCategory, string> = {
  flooring: 'کف‌پوش و سرامیک',
  wall_covering: 'دیوارپوش و کاغذدیواری',
  lighting: 'نورپردازی و لوستر',
  furniture: 'مبلمان و چوب',
  decor: 'لوازم دکوری و گیاهان'
};
