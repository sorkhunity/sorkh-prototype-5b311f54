export type RoomType = 'living_room' | 'kitchen' | 'bedroom' | 'office';
export type StyleType = 'modern_warm' | 'minimalist' | 'classic_persian' | 'scandinavian' | 'bohemian';
export type CategoryType = 'flooring' | 'wall_covering' | 'lighting' | 'furniture' | 'decor';
export type BudgetPriorityType = 'aesthetic' | 'durability' | 'comfort';
export type ProjectStatusType = 'active' | 'review' | 'completed';

export const ROOM_LABELS: Record<RoomType, string> = {
  living_room: 'نشیمن و پذیرایی',
  kitchen: 'آشپزخانه مدرن',
  bedroom: 'اتاق خواب',
  office: 'دفتر کار خانگی'
};

export const STYLE_LABELS: Record<StyleType, string> = {
  modern_warm: 'مدرن گرم',
  minimalist: 'مینیمال خلوت',
  classic_persian: 'کلاسیک ایرانی',
  scandinavian: 'اسکاندیناوی',
  bohemian: 'بوهمین هنری'
};

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  flooring: 'کف‌پوش و سرامیک',
  wall_covering: 'دیوارپوش و کاغذ',
  lighting: 'روشنایی و لوستر',
  furniture: 'مبلمان و صندلی',
  decor: 'لوازم دکوری و فرش'
};

export const PRIORITY_LABELS: Record<BudgetPriorityType, string> = {
  aesthetic: 'زیبایی بصری',
  durability: 'دوام و کیفیت',
  comfort: 'راحتی و ارگونومی'
};

export const STATUS_LABELS: Record<ProjectStatusType, string> = {
  active: 'در حال طراحی',
  review: 'آماده بازبینی',
  completed: 'تکمیل شده'
};

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  preferredStyle: StyleType;
  budgetPriority: BudgetPriorityType;
  selectedLikes: string[];
}

export interface UserPersona {
  id: string;
  name: string;
  title: string;
  avatar: string;
  propertyType: string;
  areaSqm: number;
  location: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: CategoryType;
  style: StyleType;
  pricePerUnit: number;
  priceToman: number;
  unit: string;
  image: string;
  rating: number;
  ecoFriendly: boolean;
  durabilityScore: number;
  description: string;
}

export interface ProjectModel {
  id: string;
  personaId: string;
  title: string;
  room: RoomType;
  totalBudget: number;
  spentBudget: number;
  status: ProjectStatusType;
  familyMembers: FamilyMember[];
  items: MaterialItem[];
  conflictScore: number;
  aiRecommendation: string;
}

export interface CartItem {
  material: MaterialItem;
  quantity: number;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
