import { Product, ProjectItem } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'پنل چوب بلوط گرم',
    category: 'wood',
    price: 4800000,
    rating: 4.9,
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    description: 'چوب طبیعی بلوط با بافت دست‌نخورده و پرداخت روغنی گیاهی جهت ایجاد حس گرما در فضای نشیمن.',
    colorName: 'قهوه‌ای عسلی',
    texture: 'طبیعی و گره‌دار',
    warmthScore: 98
  },
  {
    id: 'p2',
    name: 'پارچه کتان ارگانیک نخودی',
    category: 'fabric',
    price: 1950000,
    rating: 4.8,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    description: 'کتان ۱۰۰ درصد ارگانیک با تنالیته نخودی آرامش‌بخش مناسب برای روکش مبلمان و پرده.',
    colorName: 'نخودی روشن',
    texture: 'مات و تنفس‌پذیر',
    warmthScore: 92
  },
  {
    id: 'p3',
    name: 'سنگ مرمریت کرم طبیعی',
    category: 'stone',
    price: 7200000,
    rating: 5.0,
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    description: 'سنگ مرمریت با رگه‌های گرم خاکی، صیقل‌خورده با دست برای کف‌پوش و کانتر.',
    colorName: 'کرم خاکی',
    texture: 'صیقلی و رگه‌دار',
    warmthScore: 85
  },
  {
    id: 'p4',
    name: 'برنج پتینه‌کاری شده مات',
    category: 'metal',
    price: 3400000,
    rating: 4.7,
    image: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    description: 'دستگیره و یراق‌آلات برنجی با پتینه‌کاری دستی برای ایجاد اصالت در جزئیات خانه.',
    colorName: 'برنجی کهنه',
    texture: 'مات و برجسته',
    warmthScore: 88
  },
  {
    id: 'p5',
    name: 'کاشی سفالی دست‌ساز',
    category: 'ceramics',
    price: 2600000,
    rating: 4.9,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'کاشی‌های پخته شده در کوره سنتی با لعاب ترک‌دار فیروزه‌ای گرم و خاکی.',
    colorName: 'سفالی خاکی',
    texture: 'برجسته و دست‌ساز',
    warmthScore: 95
  },
  {
    id: 'p6',
    name: 'چوب ترمووود گردو',
    category: 'wood',
    price: 5900000,
    rating: 4.9,
    image: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    description: 'چوب گردوی اصیل ایرانی با رنگ‌دانه عمیق تیره و گرم برای دیوارکوب و دکور.',
    colorName: 'گردویی تیره',
    texture: 'خط‌دار ظریف',
    warmthScore: 97
  }
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'pr1',
    title: 'ویلای آرامش کوهستانی',
    location: 'لواسان، تهران',
    style: 'مدرن گرم روستیک',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    description: 'طراحی کامل فضای داخلی با محوریت چوب بلوط، نورپردازی کهربایی ملایم و مبلمان کتان.',
    details: ['متراژ: ۲۸۰ متر مربع', 'زمان اجرا: ۴ ماه', 'پالت رنگی: گرم و خاکی']
  },
  {
    id: 'pr2',
    title: 'آپارتمان نور و بافت',
    location: 'الهیه، تهران',
    style: 'مینیمال ارگانیک',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    description: 'استفاده از مصالح طبیعی دست‌ساز، سنگ مرمریت کرم و پارچه‌های تنفس‌پذیر برای فضایی آرام.',
    details: ['متراژ: ۱۶5 متر مربع', 'زمان اجرا: ۳ ماه', 'پالت رنگی: نخودی و بژ']
  },
  {
    id: 'pr3',
    title: 'خانه صمیمیت و چای',
    location: 'نوران، اصفهان',
    style: 'سنتی بازآفرینی شده',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'تلفیق کاشی‌های سفالی دست‌ساز با چوب گردو و فرش‌های پشمی اصیل ایرانی.',
    details: ['متراژ: ۲۱۰ متر مربع', 'زمان اجرا: ۵ ماه', 'پالت رنگی: سفالی و گرم']
  }
];
