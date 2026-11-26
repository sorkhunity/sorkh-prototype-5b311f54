export type UserPersona = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  propertyType: string;
  areaSqm: number;
  location: string;
};

export type MaterialCategory = 'flooring' | 'wall_covering' | 'lighting' | 'furniture' | 'decor';
export type RoomType = 'living_room' | 'master_bedroom' | 'kitchen' | 'bathroom' | 'studio' | 'office';
export type StyleType = 'modern_warm' | 'minimalist' | 'classic_persian' | 'scandinavian' | 'industrial';

export const CATEGORY_LABELS: Record<MaterialCategory, string> = {
  flooring: 'کف‌پوش و سرامیک',
  wall_covering: 'دیوارپوش و کاغذ',
  lighting: 'روشنایی و لوستر',
  furniture: 'مبلمان و دکور',
  decor: 'تزئینات و فرش'
};

export const ROOM_LABELS: Record<RoomType, string> = {
  living_room: 'نشیمن و پذیرایی',
  master_bedroom: 'اتاق خواب مستر',
  kitchen: 'آشپزخانه لوکس',
  bathroom: 'سرویس و حمام',
  studio: 'استودیو کار',
  office: 'دفتر کار خانگی'
};

export const STYLE_LABELS: Record<StyleType, string> = {
  modern_warm: 'مدرن گرم',
  minimalist: 'مینیمال خلوت',
  classic_persian: 'کلاسیک ایرانی',
  scandinavian: 'اسکاندیناوی',
  industrial: 'صنعتی مدرن'
};

export type MaterialItem = {
  id: string;
  name: string;
  category: MaterialCategory;
  style: StyleType;
  pricePerUnit: number;
  priceToman: number;
  unit: string;
  image: string;
  rating: number;
  ecoFriendly: boolean;
  durabilityScore: number;
  description: string;
};

export type ProjectItem = {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  priceToman: number;
  status: 'pending' | 'approved' | 'ordered';
};

export type ProjectModel = {
  id: string;
  personaId: string;
  title: string;
  room: RoomType;
  totalBudget: number;
  spentBudget: number;
  status: 'active' | 'planning' | 'completed';
  familyMembers: string[];
  conflictScore: number;
  aiRecommendation: string;
  items: ProjectItem[];
};

export type CartItem = {
  material: MaterialItem;
  quantity: number;
};
