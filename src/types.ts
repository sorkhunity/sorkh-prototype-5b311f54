export type PersonaId = "sara" | "ali";
export type CategoryKey = "all" | "flooring" | "wallcovering" | "ceramics" | "wood";
export type ProjectStyleKey = "modern_minimal" | "classic_luxury" | "warm_nordic";
export type RoomKey = "living_room" | "kitchen" | "master_bedroom";

export interface UserPersona {
  id: PersonaId;
  name: string;
  role: string;
  avatar: string;
  goal: string;
  challenge: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: CategoryKey;
  priceToman: number;
  unit: string;
  image: string;
  supplier: string;
  inStock: boolean;
}

export interface RoomSpot {
  id: string;
  name: string;
  room: RoomKey;
  currentMaterialId: string;
  xPercent: number;
  yPercent: number;
}

export interface ProjectModel {
  id: string;
  personaId: PersonaId;
  title: string;
  style: ProjectStyleKey;
  budgetToman: number;
  spentToman: number;
  image: string;
  description: string;
  spots: RoomSpot[];
}

export interface CartItem {
  material: MaterialItem;
  quantity: number;
}

export interface ConsultationBooking {
  id: string;
  personaId: PersonaId;
  dateStr: string;
  timeSlot: string;
  expertName: string;
  status: "confirmed" | "pending";
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  all: "همه دسته‌ها",
  flooring: "کفپوش",
  wallcovering: "دیوارپوش",
  ceramics: "سرامیک و سنگ",
  wood: "چوب و پنل"
};

export const STYLE_LABELS: Record<ProjectStyleKey, string> = {
  modern_minimal: "مدرن مینیمال",
  classic_luxury: "کلاسیک لوکس",
  warm_nordic: "نورث‌ک گرم و آرام"
};

export const ROOM_LABELS: Record<RoomKey, string> = {
  living_room: "نشیمن و پذیرایی",
  kitchen: "آشپزخانه",
  master_bedroom: "اتاق خواب اصلی"
};
