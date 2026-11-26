import { UserPersona, ProjectModel, MaterialItem } from "../types";

export const mockPersonas: UserPersona[] = [
  {
    id: "sara",
    name: "سارا احمدی",
    role: "خانواده در حال بازسازی",
    avatar: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    goal: "تطبیق سلیقه اعضای خانواده و مدیریت بودجه بازسازی منزل مسکونی",
    challenge: "اختلاف نظر بین اعضای خانواده بر سر سبک مدرن و کلاسیک و نگرانی از افزایش هزینه‌ها"
  },
  {
    id: "ali",
    name: "علی رضایی",
    role: "خریدار مسکن جدید",
    avatar: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
    goal: "بررسی پتانسیل فضا پیش از خرید و تصور دکوراسیون نهایی واحد ۱۴۰ متری",
    challenge: "عدم تصور فضای نهایی با نقشه خام و نیاز به تخمین دقیق هزینه متریال"
  }
];

export const mockMaterials: MaterialItem[] = [
  {
    id: "mat-1",
    name: "پارکت چوب بلوط طبیعی تبرستان",
    category: "flooring",
    priceToman: 1850000,
    unit: "متر مربع",
    image: "/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg",
    supplier: "چوب‌سرای آرک",
    inStock: true
  },
  {
    id: "mat-2",
    name: "کاغذ دیواری بافت‌دار مینیمال ارث",
    category: "wallcovering",
    priceToman: 950000,
    unit: "رول ۱۰ متری",
    image: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    supplier: "دکوراسیون مدرن",
    inStock: true
  },
  {
    id: "mat-3",
    name: "سرامیک پرسلان اسلب طرح سنگ تراورتن",
    category: "ceramics",
    priceToman: 1420000,
    unit: "متر مربع",
    image: "/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg",
    supplier: "سرامیک البرز",
    inStock: true
  },
  {
    id: "mat-4",
    name: "پنل چوبی آکوستیک دیواری راش",
    category: "wood",
    priceToman: 2400000,
    unit: "پنل ۳ متری",
    image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
    supplier: "چوب آرا",
    inStock: true
  },
  {
    id: "mat-5",
    name: "سرامیک مات ضد خش طوسی تیره",
    category: "ceramics",
    priceToman: 1150000,
    unit: "متر مربع",
    image: "/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg",
    supplier: "سرامیک البرز",
    inStock: true
  },
  {
    id: "mat-6",
    name: "کاغذ دیواری پتینه طلایی کلاسیک",
    category: "wallcovering",
    priceToman: 1300000,
    unit: "رول ۱۰ متری",
    image: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
    supplier: "دکوراسیون مدرن",
    inStock: true
  }
];

export const mockProjects: ProjectModel[] = [
  {
    id: "proj-1",
    personaId: "sara",
    title: "بازسازی واحد مسکونی فرمانیه (۱۴۰ متر)",
    style: "warm_nordic",
    budgetToman: 120000000,
    spentToman: 78500000,
    image: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    description: "پروژه خانوادگی با تمرکز بر ایجاد فضای گرم، آرامش‌بخش و استفاده از متریال طبیعی چوب و رنگ‌های خنثی.",
    spots: [
      { id: "spot-1", name: "کفپوش نشیمن", room: "living_room", currentMaterialId: "mat-1", xPercent: 45, yPercent: 65 },
      { id: "spot-2", name: "دیوار شاخص پذیرایی", room: "living_room", currentMaterialId: "mat-2", xPercent: 25, yPercent: 40 },
      { id: "spot-3", name: "کفپوش آشپزخانه", room: "kitchen", currentMaterialId: "mat-3", xPercent: 70, yPercent: 75 }
    ]
  },
  {
    id: "proj-2",
    personaId: "ali",
    title: "طراحی داخلی آپارتمان نوساز سعادت‌آباد",
    style: "modern_minimal",
    budgetToman: 95000000,
    spentToman: 45000000,
    image: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
    description: "طراحی مدرن با خطوط ساده، نورپردازی مخفی و متریال لوکس سرامیک اسلب و چوب راش.",
    spots: [
      { id: "spot-4", name: "کفپوش پذیرایی", room: "living_room", currentMaterialId: "mat-5", xPercent: 50, yPercent: 70 },
      { id: "spot-5", name: "دیوار اتاق خواب", room: "master_bedroom", currentMaterialId: "mat-4", xPercent: 30, yPercent: 45 }
    ]
  }
];
