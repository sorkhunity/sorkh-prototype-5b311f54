import { MaterialItem, ProjectModel, UserPersona } from '../types';

export const mockPersonas: UserPersona[] = [
  {
    id: 'per_1',
    name: 'سارا و علی',
    title: 'خانواده طراح در ونک',
    avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    propertyType: 'آپارتمان مسکونی',
    areaSqm: 140,
    location: 'تهران، ونک'
  },
  {
    id: 'per_2',
    name: 'دکتر سهیلا مهدوی',
    title: 'متخصص کلینیک و منزل مدرن',
    avatar: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    propertyType: 'پنتهاوس',
    areaSqm: 210,
    location: 'تهران، الهیه'
  },
  {
    id: 'per_3',
    name: 'آرش کیانی',
    title: 'استارتاپی و علاقه‌مند به سبک مینیمال',
    avatar: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    propertyType: 'آپارتمان استودیو',
    areaSqm: 85,
    location: 'تهران، سعادت‌آباد'
  }
];

export const mockMaterials: MaterialItem[] = [
  {
    id: 'mat_1',
    name: 'پارکت چوبی بلوط طبیعی',
    category: 'flooring',
    style: 'modern_warm',
    pricePerUnit: 2850000,
    priceToman: 2850000,
    unit: 'متر مربع',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 92,
    description: 'چوب بلوط روس با پوشش روغن گیاهی مقاوم در برابر رطوبت و خط و خش.'
  },
  {
    id: 'mat_2',
    name: 'سرامیک طرح سنگ مرمر کالاکاتا',
    category: 'flooring',
    style: 'minimalist',
    pricePerUnit: 1450000,
    priceToman: 1450000,
    unit: 'متر مربع',
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    rating: 4.7,
    ecoFriendly: false,
    durabilityScore: 98,
    description: 'سرامیک پرسلانی پولیش خورده درجه یک با رگه‌های طلایی و خاکستری.'
  },
  {
    id: 'mat_3',
    name: 'کاغذ دیواری بافت‌دار مخملی',
    category: 'wall_covering',
    style: 'classic_persian',
    pricePerUnit: 950000,
    priceToman: 950000,
    unit: 'رول',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.6,
    ecoFriendly: true,
    durabilityScore: 85,
    description: 'کاغذ دیواری قابل شستشو با طرح دامسک کلاسیک ایرانی و لطافت مخمل.'
  },
  {
    id: 'mat_4',
    name: 'پنل چوبی آکوستیک دکوراتیو',
    category: 'wall_covering',
    style: 'scandinavian',
    pricePerUnit: 1800000,
    priceToman: 1800000,
    unit: 'پنل',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.8,
    ecoFriendly: true,
    durabilityScore: 90,
    description: 'پنل‌های اسلت چوبی روی نمد جاذب صدا، مناسب برای دیوار پشت تلویزیون.'
  },
  {
    id: 'mat_5',
    name: 'لوستر مدرن حلقه‌ای برنجی',
    category: 'lighting',
    style: 'modern_warm',
    pricePerUnit: 6400000,
    priceToman: 6400000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 95,
    description: 'نورپردازی LED با قابلیت تنظیم دمای رنگ و بدنه آلومینیومی آبکاری شده.'
  },
  {
    id: 'mat_6',
    name: 'آویز سقفی بتنی مینیمال',
    category: 'lighting',
    style: 'minimalist',
    pricePerUnit: 1250000,
    priceToman: 1250000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.5,
    ecoFriendly: true,
    durabilityScore: 99,
    description: 'طراحی صنعتی دست‌ساز با بتن سبک و کابل کنفی باکیفیت.'
  },
  {
    id: 'mat_7',
    name: 'مبل ال راحتی پارچه‌ای کتان',
    category: 'furniture',
    style: 'scandinavian',
    pricePerUnit: 34500000,
    priceToman: 34500000,
    unit: 'ست',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 91,
    description: 'اسکلت چوب روس، فوم سرد اسفنجی با پارچه‌های ضد لک قابل شستشو.'
  },
  {
    id: 'mat_8',
    name: 'میز ناهارخوری چوب راش',
    category: 'furniture',
    style: 'modern_warm',
    pricePerUnit: 18500000,
    priceToman: 18500000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.8,
    ecoFriendly: true,
    durabilityScore: 96,
    description: 'چوب طبیعی راش گرجستان با اتصالات صنعتی مقاوم و رنگ پلی‌استر مات.'
  },
  {
    id: 'mat_9',
    name: 'فرش دستباف گونه مدرن',
    category: 'decor',
    style: 'bohemian',
    pricePerUnit: 12000000,
    priceToman: 12000000,
    unit: 'تخته',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.7,
    ecoFriendly: true,
    durabilityScore: 94,
    description: 'الیاف پشم طبیعی با نقوش هندسی الهام‌گرفته از دستبافته‌های عشایری.'
  },
  {
    id: 'mat_10',
    name: 'گلدان سرامیکی دست‌ساز بزرگ',
    category: 'decor',
    style: 'minimalist',
    pricePerUnit: 2400000,
    priceToman: 2400000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    rating: 4.6,
    ecoFriendly: true,
    durabilityScore: 88,
    description: 'سرامیک پخته شده در کوره با لعاب مات طوسی و طراحی ارگانیک.'
  }
];

export const mockProjects: ProjectModel[] = [
  {
    id: 'proj_1',
    personaId: 'per_1',
    title: 'طراحی نشیمن گرم خانواده ونک',
    room: 'living_room',
    totalBudget: 85000000,
    spentBudget: 59500000,
    status: 'active',
    familyMembers: [
      { id: 'fm_1', name: 'سارا', role: 'طراح داخلی', avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', preferredStyle: 'modern_warm', budgetPriority: 'aesthetic', selectedLikes: ['چوب طبیعی', 'نور گرم'] },
      { id: 'fm_2', name: 'علی', role: 'معمار', avatar: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg', preferredStyle: 'minimalist', budgetPriority: 'durability', selectedLikes: ['خطوط ساده', 'بتن'] }
    ],
    items: [mockMaterials[0], mockMaterials[4], mockMaterials[6]],
    conflictScore: 18,
    aiRecommendation: 'ترکیب پارکت بلوط با مبلمان اسکاندیناوی اختلاف سلیقه بین چوب طبیعی و خطوط مینیمال را به بهترین شکل حل کرده است.'
  },
  {
    id: 'proj_2',
    personaId: 'per_2',
    title: 'پنتهاوس الهیه - سالن پذیرایی لوکس',
    room: 'living_room',
    totalBudget: 150000000,
    spentBudget: 112000000,
    status: 'review',
    familyMembers: [
      { id: 'fm_3', name: 'سهیلا', role: 'متخصص پزشکی', avatar: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg', preferredStyle: 'classic_persian', budgetPriority: 'aesthetic', selectedLikes: ['سنگ مرمر', 'لوستر برنجی'] }
    ],
    items: [mockMaterials[1], mockMaterials[2], mockMaterials[4]],
    conflictScore: 5,
    aiRecommendation: 'استفاده از سرامیک کالاکاتا و کاغذ دیواری مخملی فضای بسیار مجللی با تم ایرانی ایجاد کرده است.'
  },
  {
    id: 'proj_3',
    personaId: 'per_3',
    title: 'استودیو مینیمال سعادت‌آباد',
    room: 'office',
    totalBudget: 50000000,
    spentBudget: 38500000,
    status: 'active',
    familyMembers: [
      { id: 'fm_4', name: 'آرش', role: 'برنامه‌نویس', avatar: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg', preferredStyle: 'minimalist', budgetPriority: 'comfort', selectedLikes: ['بتن', 'نور خطی'] }
    ],
    items: [mockMaterials[1], mockMaterials[5], mockMaterials[9]],
    conflictScore: 10,
    aiRecommendation: 'تمرکز بر اقلام کاربردی و مینیمال تمرکز را در محیط کار خانگی به حداکثر می‌رساند.'
  }
];
