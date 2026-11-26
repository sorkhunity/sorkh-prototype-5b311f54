import { MaterialItem, ProjectModel, UserPersona } from '../types';

export const mockPersonas: UserPersona[] = [
  {
    id: 'per_1',
    name: 'سارا و همایون',
    role: 'زوج جوان معمار',
    avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    budgetStyle: 'اقتصادی هوشمند',
    description: 'به دنبال فضایی گرم، مینیمال و پر از نور طبیعی برای خانه ۱۱۰ متری خود هستند.'
  },
  {
    id: 'per_2',
    name: 'دکتر فروغی',
    role: 'متخصص قلب و علاقه‌مند هنر',
    avatar: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    budgetStyle: 'لوکس و ممتاز',
    description: 'ترجیح می‌دهند متریال اصیل ایرانی با المان‌های مدرن و نورپردازی حرفه‌ای ترکیب شود.'
  },
  {
    id: 'per_3',
    name: 'خانواده رضایی',
    role: 'خانواده ۴ نفره با فرزند کوچک',
    avatar: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg',
    budgetStyle: 'مقاوم و دوستدار کودک',
    description: 'نیاز به متریال ضدخش، ضدآکوا و چیدمان ایمن و گرم دارند.'
  }
];

export const mockMaterials: MaterialItem[] = [
  {
    id: 'mat-1',
    name: 'پارکت چوب بلوط گرم (طبیعی)',
    category: 'flooring',
    style: 'modern_warm',
    pricePerUnit: 2400000,
    priceToman: 240000,
    unit: 'مترمربع',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 92,
    description: 'چوب بلوط طبیعی با بافت گرم و پرداخت روغن گیاهی ضدخش، مناسب برای فضای نشیمن و اتاق خواب.'
  },
  {
    id: 'mat-2',
    name: 'سرامیک طرح تراورتن روشن',
    category: 'flooring',
    style: 'minimalist',
    pricePerUnit: 950000,
    priceToman: 95000,
    unit: 'مترمربع',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    rating: 4.7,
    ecoFriendly: true,
    durabilityScore: 98,
    description: 'سرامیک پرسلانی با طرح ملایم تراورتن، مقاوم در برابر رطوبت و با جلوه ای دلباز.'
  },
  {
    id: 'mat-3',
    name: 'کاغذ دیواری بافت‌دار لینن طبیعی',
    category: 'wall_covering',
    style: 'scandinavian',
    pricePerUnit: 680000,
    priceToman: 68000,
    unit: 'رول',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.8,
    ecoFriendly: true,
    durabilityScore: 88,
    description: 'کاغذدیواری تنفس‌پذیر با الیاف طبیعی کتان که حس گرمای بصری به دیوارها می‌بخشد.'
  },
  {
    id: 'mat-4',
    name: 'آویز نور خطی چوب راش',
    category: 'lighting',
    style: 'modern_warm',
    pricePerUnit: 4200000,
    priceToman: 420000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 95,
    description: 'چراغ آویز دست‌ساز ساخته شده از چوب راش گرجستان با نور ملایم ۳۰۰۰ کلوین.'
  },
  {
    id: 'mat-5',
    name: 'مبل راحتی مدولار پارچه‌ای کتان',
    category: 'furniture',
    style: 'scandinavian',
    pricePerUnit: 28500000,
    priceToman: 2850000,
    unit: 'ست کامل',
    image: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg',
    rating: 4.6,
    ecoFriendly: false,
    durabilityScore: 90,
    description: 'مبلمان مدولار ارگونومیک با فوم سرد و پارچه ضدلک قابل شستشو.'
  },
  {
    id: 'mat-6',
    name: 'فرش دستباف گونه مدرن پشمی',
    category: 'decor',
    style: 'classic_persian',
    pricePerUnit: 14500000,
    priceToman: 1450000,
    unit: 'تخته',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 96,
    description: 'تلفیق نقوش اصیل قالی ایرانی با پالت رنگی خنثی و الیاف طبیعی پشم.'
  }
];

export const mockProjects: ProjectModel[] = [
  {
    id: 'proj_1',
    personaId: 'per_1',
    title: 'بازطراحی آپارتمان الهیه',
    clientName: 'سارا و همایون',
    propertyType: 'آپارتمان مسکونی',
    areaSqm: 110,
    stylePreference: 'modern_warm',
    budgetTotal: 180000000,
    spentBudget: 115000000,
    status: 'designing',
    notes: 'استفاده حداکثری از چوب بلوط و رنگ‌های گرم خاکی برای ایجاد آرامش خانه.',
    rooms: [
      { id: 'r1', name: 'living_room', dimensions: '6x5', style: 'modern_warm', selectedMaterials: ['mat-1', 'mat-4'], budget: 80000000 },
      { id: 'r2', name: 'kitchen', dimensions: '4x3', style: 'modern_warm', selectedMaterials: ['mat-2'], budget: 35000000 }
    ],
    familyMembers: ['همایون', 'سارا'],
    conflictScore: 12,
    aiRecommendation: 'ترکیب پارکت چوب بلوط با نورپردازی خطی ۳۰۰۰ کلوین، حس راحتی فضا را ۴۵ درصد افزایش می‌دهد.'
  },
  {
    id: 'proj_2',
    personaId: 'per_2',
    title: 'پنت‌هاوس نیاوران',
    clientName: 'دکتر فروغی',
    propertyType: 'پنت‌هاوس',
    areaSqm: 220,
    stylePreference: 'classic_persian',
    budgetTotal: 450000000,
    spentBudget: 310000000,
    status: 'ready',
    notes: 'ترکیب المان‌های اصیل معماری ایرانی با خطوط مینیمال معاصر.',
    rooms: [
      { id: 'r3', name: 'living_room', dimensions: '9x7', style: 'classic_persian', selectedMaterials: ['mat-6'], budget: 200000000 }
    ],
    familyMembers: ['دکتر فروغی'],
    conflictScore: 5,
    aiRecommendation: 'فرش دستباف مدرن پشمی نقطه عطف بصری سالن پذیرایی خواهد بود.'
  }
];
