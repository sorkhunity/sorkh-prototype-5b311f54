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
    unit: 'رول ۱۰ متری',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.6,
    ecoFriendly: true,
    durabilityScore: 85,
    description: 'قابل شستشو با طرح سنتی اصیل الهام‌گرفته از معماری ایرانی.'
  },
  {
    id: 'mat_4',
    name: 'لوستر خطی مدرن برنجی',
    category: 'lighting',
    style: 'modern_warm',
    pricePerUnit: 6400000,
    priceToman: 6400000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 95,
    description: 'نورپردازی گرم با قابلیت تنظیم شدت و دما از طریق ریموت.'
  },
  {
    id: 'mat_5',
    name: 'مبل راحتی مدولار ال',
    category: 'furniture',
    style: 'scandinavian',
    pricePerUnit: 34000000,
    priceToman: 34000000,
    unit: 'ست کامل',
    image: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    rating: 4.8,
    ecoFriendly: true,
    durabilityScore: 90,
    description: 'پارچه ضد لک با فوم سرد طبی و اسکلت چوب راش.'
  },
  {
    id: 'mat_6',
    name: 'فرش دستباف گونه مدرن',
    category: 'decor',
    style: 'minimalist',
    pricePerUnit: 12500000,
    priceToman: 12500000,
    unit: 'تخته (۶ متری)',
    image: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg',
    rating: 4.9,
    ecoFriendly: true,
    durabilityScore: 96,
    description: 'بافت ۱۲۰۰ شانه با الیاف اکریلیک هیت ست شده ضد حساسیت.'
  },
  {
    id: 'mat_7',
    name: 'پنل چوبی آکوستیک دیواری',
    category: 'wall_covering',
    style: 'industrial',
    pricePerUnit: 1850000,
    priceToman: 1850000,
    unit: 'پنل ۲ متری',
    image: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    rating: 4.7,
    ecoFriendly: true,
    durabilityScore: 94,
    description: 'عایق صدا و حرارت با ظاهر چوب طبیعی برای اتاق‌های نشیمن و کار.'
  },
  {
    id: 'mat_8',
    name: 'آویز سقفی بتنی مینیمال',
    category: 'lighting',
    style: 'industrial',
    pricePerUnit: 1100000,
    priceToman: 1100000,
    unit: 'عدد',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    rating: 4.5,
    ecoFriendly: true,
    durabilityScore: 99,
    description: 'طراحی صنعتی دست‌ساز مناسب برای اپن آشپزخانه و میز ناهارخوری.'
  }
];

export const mockProjects: ProjectModel[] = [
  {
    id: 'proj_1',
    personaId: 'per_1',
    title: 'بازسازی کامل نشیمن و آشپزخانه ونک',
    room: 'living_room',
    totalBudget: 120000000,
    spentBudget: 48500000,
    status: 'active',
    familyMembers: ['سارا (طراح)', 'علی (مهندس)'],
    conflictScore: 12,
    aiRecommendation: 'با توجه به سلیقه مشترک شما در سبک مدرن گرم، استفاده از پارکت چوبی بلوط با نورپردازی خطی گرم بهترین همخوانی را دارد.',
    items: [
      { id: 'pi_1', materialId: 'mat_1', materialName: 'پارکت چوبی بلوط طبیعی', quantity: 25, priceToman: 2850000, status: 'approved' },
      { id: 'pi_2', materialId: 'mat_4', materialName: 'لوستر خطی مدرن برنجی', quantity: 2, priceToman: 6400000, status: 'pending' }
    ]
  },
  {
    id: 'proj_2',
    personaId: 'per_2',
    title: 'پنتهاوس لوکس الهیه',
    room: 'master_bedroom',
    totalBudget: 250000000,
    spentBudget: 92000000,
    status: 'active',
    familyMembers: ['دکتر مهدوی'],
    conflictScore: 5,
    aiRecommendation: 'ترکیب سنگ مرمر سفید کالاکاتا با مبلمان اسکاندیناوی جلوه ای بسیار باشکوه ایجاد میکند.',
    items: [
      { id: 'pi_3', materialId: 'mat_2', materialName: 'سرامیک طرح سنگ مرمر کالاکاتا', quantity: 40, priceToman: 1450000, status: 'approved' }
    ]
  },
  {
    id: 'proj_3',
    personaId: 'per_3',
    title: 'استودیوی مینیمال سعادت‌آباد',
    room: 'studio',
    totalBudget: 80000000,
    spentBudget: 34000000,
    status: 'planning',
    familyMembers: ['آرش'],
    conflictScore: 0,
    aiRecommendation: 'استفاده از پنل های آکوستیک و نور خطی مینیمال تمرکز کاری را افزایش میدهد.',
    items: [
      { id: 'pi_4', materialId: 'mat_7', materialName: 'پنل چوبی آکوستیک دیواری', quantity: 10, priceToman: 1850000, status: 'pending' }
    ]
  }
];
