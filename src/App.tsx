import React, { useState } from 'react';
import { Project, Material, MaterialCategory, ROOM_LABELS } from './types';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MaterialsSection } from './components/MaterialsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Sparkles, ShoppingBag, PhoneCall, Calculator, CheckCircle, ArrowRight, Menu, X, Send } from 'lucide-react';

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'ویلای مسکونی لواسان',
    style: 'مدرن ارگانیک',
    location: 'لواسان، تهران',
    year: '۱۴۰۲',
    area: '۳۲۰ متر مربع',
    roomType: 'living',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    gallery: [
      '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
      '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg'
    ],
    description: 'طراحی و اجرای کامل دکوراسیون داخلی ویلایی با استفاده از چوب طبیعی راش، ترموود، سنگ تراورتن روشن و نورپردازی خطی مخفی برای ایجاد حداکثر آرامش.',
    fullDescription: 'طراحی و اجرای کامل دکوراسیون داخلی ویلایی با استفاده از چوب طبیعی راش، ترموود، سنگ تراورتن روشن و نورپردازی خطی مخفی برای ایجاد حداکثر آرامش. این پروژه با رویکرد ارگانیک و پیوند میان فضای داخل و بیرون طبیعت طراحی شده است.',
    client: 'خانواده احمدی',
    features: ['ترموود مقاوم در برابر رطوبت', 'شومینه بیودار مدرن', 'کابینت‌های تمام چوب', 'سیستم هوشمند روشنایی'],
    materialsUsed: ['پارکت چوبی طبیعی', 'سنگ تراورتن بژ', 'پنل آکوستیک دیواری']
  },
  {
    id: 'p2',
    title: 'آپارتمان مسکونی الهیه',
    style: 'مینیمال گرم',
    location: 'الهیه، تهران',
    year: '۱۴۰۳',
    area: '۱۸۰ متر مربع',
    roomType: 'bedroom',
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    gallery: [
      '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
      '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
    ],
    description: 'ترکیب خطوط مینیمال با رنگ‌های گرم خاکی و متریال‌های طبیعی نظیر سنگ مرمر مات و پارکت‌های چوب بلوط برای فضایی صمیمی و شیک.',
    fullDescription: 'ترکیب خطوط مینیمال با رنگ‌های گرم خاکی و متریال‌های طبیعی نظیر سنگ مرمر مات و پارکت‌های چوب بلوط برای فضایی صمیمی و شیک در قلب الهیه.',
    client: 'جناب دکتر راد',
    features: ['طراحی یکپارچه آشپزخانه و نشیمن', 'دیوارپوش چوبی عمودی', 'نورپردازی گرم ۳۰۰۰K'],
    materialsUsed: ['کاشی پرسلان طرح سنگ', 'رنگ دکوراتیو بافت‌دار']
  },
  {
    id: 'p3',
    title: 'پنت‌هاوس نیاوران',
    style: 'لوکس کلاسیک مدرن',
    location: 'نیاوران، تهران',
    year: '۱۴۰۱',
    area: '۴۵۰ متر مربع',
    roomType: 'living',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    gallery: [
      '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
      '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg'
    ],
    description: 'فضایی بی‌نظیر با چشم‌انداز کوهستان، استفاده از سنگ‌های اسلب یکپارچه، جزیره آشپزخانه سنگ طبیعی و مبلمان سفارشی.',
    fullDescription: 'فضایی بی‌نظیر با چشم‌انداز کوهستان، استفاده از سنگ‌های اسلب یکپارچه، جزیره آشپزخانه سنگ طبیعی و مبلمان سفارشی با بالاترین استاندارد روز اروپا.',
    client: 'مهندس کاظمی',
    features: ['اسلب سنگ الیگودرز', 'چوب گردو آمریکایی', 'پنجره‌های تمام‌قد عایق صدا'],
    materialsUsed: ['سنگ اسلب طبیعی', 'چوب گردو', 'شیرآلات توکار طلایی مات']
  }
];

const INITIAL_MATERIALS: Material[] = [
  {
    id: 'm1',
    name: 'پارکت تمام چوب بلوط روسی',
    category: 'چوب و پارکت',
    price: 2400000,
    unit: 'متر مربع',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    description: 'چوب طبیعی بلوط با فرآوری حرارتی مقاوم در برابر خش و رطوبت، مناسب فضاهای نشیمن و اتاق خواب.',
    inStock: true,
    rating: 4.9
  },
  {
    id: 'm2',
    name: 'سنگ اسلب مرمریت بژ گرم',
    category: 'سنگ و سرامیک',
    price: 4800000,
    unit: 'متر مربع',
    image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    description: 'سنگ طبیعی صیقلی با رگه‌های ملایم طلایی و کرم، ایده‌آل برای کف‌پوش سالن پذیرایی و دیوارهای شاخص.',
    inStock: true,
    rating: 4.8
  },
  {
    id: 'm3',
    name: 'شیرآلات توکار مدرن مدل آیریا',
    category: 'شیرآلات',
    price: 12500000,
    unit: 'ست کامل',
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    description: 'آلیاژ برنج خالص با آبکاری ضد زنگ و ضد لک مات، طراحی مینیمال و ارگونومیک.',
    inStock: true,
    rating: 5.0
  },
  {
    id: 'm4',
    name: 'رنگ دکوراتیو بافت‌دار ارگانیک',
    category: 'رنگ و پوشش',
    price: 850000,
    unit: 'سطل ۱۰ کیلویی',
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'پوشش دیوار پایه آب بدون بو، دوستدار محیط زیست و ایجاد‌کننده حس گرمای بتن صیقلی.',
    inStock: true,
    rating: 4.7
  },
  {
    id: 'm5',
    name: 'چراغ خطی آویز ال‌ای‌دی توکار',
    category: 'نورپردازی',
    price: 3200000,
    unit: 'متر طول',
    image: '/__l5e/assets-v1/39a51904-644f-4f9c-ac36-a30b8805e1e0/prototype-fitness.jpg',
    description: 'نور خطی ملایم با قابلیت تنظیم شدت نور (Dimming) و دمای رنگ ۳۰۰۰ کلوین مناسب ایجاد فضای دنج.',
    inStock: true,
    rating: 4.9
  },
  {
    id: 'm6',
    name: 'پنل آکوستیک چوبی دیواری',
    category: 'چوب و پارکت',
    price: 1950000,
    unit: 'پنل ۱۲۰×۶۰',
    image: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg',
    description: 'عایق صدا با روکش چوب طبیعی راش روی نمد جاذب صوت، زیبایی و آکوستیک همزمان.',
    inStock: true,
    rating: 4.8
  }
];

export default function App() {
  const [projects] = useState<Project[]>(INITIAL_PROJECTS);
  const [materials] = useState<Material[]>(INITIAL_MATERIALS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cart, setCart] = useState<{ material: Material; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationProjectTitle, setConsultationProjectTitle] = useState('');
  const [consultationSuccess, setConsultationSuccess] = useState(false);

  // Form states for consultation
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNote, setClientNote] = useState('');

  const handleExploreProjects = () => {
    const el = document.getElementById('projects-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreMaterials = () => {
    const el = document.getElementById('materials-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (material: Material) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.material.id === material.id);
      if (existing) {
        return prev.map((item) =>
          item.material.id === material.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { material, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (materialId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(materialId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.material.id === materialId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (materialId: string) => {
    setCart((prev) => prev.filter((item) => item.material.id !== materialId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleBookConsultation = (projectTitle?: string) => {
    if (projectTitle) {
      setConsultationProjectTitle(projectTitle);
    } else {
      setConsultationProjectTitle('مشاوره عمومی طراحی داخلی');
    }
    setSelectedProject(null);
    setConsultationModalOpen(true);
  };

  const submitConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultationSuccess(true);
    setTimeout(() => {
      setConsultationSuccess(false);
      setConsultationModalOpen(false);
      setClientName('');
      setClientPhone('');
      setClientNote('');
    }, 2500);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-dvh flex flex-col font-sans" style={{ backgroundColor: '#E6D5C3', color: '#2C221E' }} dir="rtl">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#E6D5C3]/90 border-b border-[#8C6D53]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md" style={{ backgroundColor: '#8C6D53', color: '#E6D5C3' }}>
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight block" style={{ color: '#2C221E' }}>آرامش خانه</span>
              <span className="text-xs font-medium block" style={{ color: '#8C6D53' }}>معماری داخلی و دکوراسیون</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#projects-section" className="hover:text-[#8C6D53] transition-colors">پروژه‌های طراحی</a>
            <a href="#materials-section" className="hover:text-[#8C6D53] transition-colors">پالت مصالح</a>
            <a href="#calculator-section" className="hover:text-[#8C6D53] transition-colors">محاسبه‌گر هزینه</a>
            <a href="#about-section" className="hover:text-[#8C6D53] transition-colors">درباره ما</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-2xl bg-white/70 hover:bg-white text-[#2C221E] shadow-sm border border-[#8C6D53]/20 transition-all flex items-center gap-2"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5 text-[#8C6D53]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8C6D53] text-[#E6D5C3] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleBookConsultation()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-semibold shadow-md transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#2C221E', color: '#E6D5C3' }}
            >
              <PhoneCall className="w-4 h-4" />
              <span>مشاوره رایگان</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-2xl bg-white/70 text-[#2C221E] border border-[#8C6D53]/20"
              aria-label="منو"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#E6D5C3] border-b border-[#8C6D53]/20 shadow-xl p-5 space-y-4 animate-fadeIn">
            <a
              href="#projects-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-medium border-b border-[#8C6D53]/10"
            >
              پروژه‌های طراحی
            </a>
            <a
              href="#materials-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-medium border-b border-[#8C6D53]/10"
            >
              پالت مصالح
            </a>
            <a
              href="#calculator-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-medium border-b border-[#8C6D53]/10"
            >
              محاسبه‌گر هزینه
            </a>
            <a
              href="#about-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-medium border-b border-[#8C6D53]/10"
            >
              درباره ما
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleBookConsultation();
              }}
              className="w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              style={{ backgroundColor: '#2C221E', color: '#E6D5C3' }}
            >
              <PhoneCall className="w-4 h-4" />
              <span>درخواست مشاوره رایگان</span>
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <HeroSection
          onExploreProjects={handleExploreProjects}
          onExploreMaterials={handleExploreMaterials}
        />

        {/* Projects Section */}
        <div id="projects-section">
          <ProjectsSection
            projects={projects}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        </div>

        {/* Materials Section */}
        <div id="materials-section">
          <MaterialsSection
            materials={materials}
            onAddToCart={handleAddToCart}
          />
        </div>

        {/* Interactive Estimator / Calculator Banner */}
        <div id="calculator-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="rounded-3xl p-8 sm:p-12 shadow-xl border border-[#8C6D53]/30 relative overflow-hidden" style={{ backgroundColor: '#F4ECE1' }}>
            <div className="absolute -left-10 -bottom-10 w-64 h-64 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: '#8C6D53' }}></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#8C6D53]/15 text-[#8C6D53]">
                  <Calculator className="w-4 h-4" />
                  <span>برآورد تقریبی بودجه</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#2C221E' }}>
                  هزینه بازسازی و دکوراسیون خانه خود را محاسبه کنید
                </h2>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#2C221E', opacity: 0.85 }}>
                  با وارد کردن متراژ تقریبی و سبک دلخواه، برآوردی شفاف از هزینه‌های متریال و طراحی داخلی دریافت کنید.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => handleBookConsultation()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold shadow-md transition-transform hover:scale-105"
                    style={{ backgroundColor: '#8C6D53', color: '#E6D5C3' }}
                  >
                    <span>دریافت پیش‌فاکتور اختصاصی</span>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur p-6 sm:p-8 rounded-2xl shadow-sm border border-[#8C6D53]/20 space-y-4">
                <h3 className="font-bold text-lg" style={{ color: '#2C221E' }}>مشاوره فوری با معماران ارشد</h3>
                <p className="text-sm text-[#2C221E]/80">
                  تیم تخصصی «آرامش خانه» آماده بازدید از پروژه و ارائه طرح سه‌بعدی اولیه است.
                </p>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-3 text-sm font-medium" style={{ color: '#2C221E' }}>
                    <CheckCircle className="w-5 h-5 text-[#8C6D53]" />
                    <span>طراحی پلان هماهنگ با سبک زندگی شما</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium" style={{ color: '#2C221E' }}>
                    <CheckCircle className="w-5 h-5 text-[#8C6D53]" />
                    <span>تأمین متریال درجه یک طبیعی با ضمانت اصالت</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium" style={{ color: '#2C221E' }}>
                    <CheckCircle className="w-5 h-5 text-[#8C6D53]" />
                    <span>نظارت دقیق مهندسی در تمامی مراحل اجرا</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div id="about-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#8C6D53]/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#8C6D53] text-[#E6D5C3]">
                درباره استودیوی آرامش خانه
              </span>
              <h2 className="text-3xl font-extrabold" style={{ color: '#2C221E' }}>
                معماری اصیل، آرامش پایدار
              </h2>
              <p className="text-base leading-relaxed" style={{ color: '#2C221E', opacity: 0.85 }}>
                ما معتقدیم خانه تنها یک سرپناه نیست؛ بلکه پناهگاهی است برای بازیابی آرامش روح و روان پس از شلوغی‌های روزمره شهری. با استفاده از متریال‌های اصیل طبیعت مانند چوب، سنگ‌های معدنی و بافت‌های گرم، فضایی می‌سازیم که با هر نفس، حس زندگی را جاری کند.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/50 border border-[#8C6D53]/20">
                  <div className="text-2xl font-extrabold text-[#8C6D53]">۱۵+</div>
                  <div className="text-sm mt-1" style={{ color: '#2C221E' }}>سال سابقه درخشان</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/50 border border-[#8C6D53]/20">
                  <div className="text-2xl font-extrabold text-[#8C6D53]">۱۲۰۰+</div>
                  <div className="text-sm mt-1" style={{ color: '#2C221E' }}>متر مربع فضای اجرا شده</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-20 blur-xl bg-[#8C6D53]"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg"
                  alt="استودیو معماری آرامش خانه"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={handleBookConsultation}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Consultation Modal */}
      {consultationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div 
            className="relative w-full max-w-lg rounded-3xl bg-[#E6D5C3] shadow-2xl border border-[#8C6D53]/30 p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#8C6D53]/20 pb-4">
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8C6D53] text-[#E6D5C3]">
                  درخواست مشاوره تخصصی
                </span>
                <h3 className="text-xl font-bold mt-1" style={{ color: '#2C221E' }}>
                  {consultationProjectTitle}
                </h3>
              </div>
              <button
                onClick={() => setConsultationModalOpen(false)}
                className="p-2 rounded-full bg-[#8C6D53]/10 hover:bg-[#8C6D53]/20 transition-colors text-[#2C221E]"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {consultationSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-green-700/20 text-green-800 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold" style={{ color: '#2C221E' }}>درخواست شما ثبت شد</h4>
                <p className="text-sm text-[#2C221E]/80">
                  کارشناسان ما به زودی جهت هماهنگی زمان بازدید و مشاوره با شما تماس خواهند گرفت.
                </p>
              </div>
            ) : (
              <form onSubmit={submitConsultation} className="space-y-4">
                <div>
                  <label htmlFor="clientName" className="block text-sm font-semibold mb-1" style={{ color: '#2C221E' }}>
                    نام و نام خانوادگی *
                  </label>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="مثال: سارا احمدی"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#8C6D53]/30 focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
                  />
                </div>

                <div>
                  <label htmlFor="clientPhone" className="block text-sm font-semibold mb-1" style={{ color: '#2C221E' }}>
                    شماره تماس همراه *
                  </label>
                  <input
                    id="clientPhone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#8C6D53]/30 focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
                  />
                </div>

                <div>
                  <label htmlFor="clientNote" className="block text-sm font-semibold mb-1" style={{ color: '#2C221E' }}>
                    توضیحات یا درخواست ویژه (اختیاری)
                  </label>
                  <textarea
                    id="clientNote"
                    rows={3}
                    value={clientNote}
                    onChange={(e) => setClientNote(e.target.value)}
                    placeholder="متراژ تقریبی، محدوده پروژه یا سبک مدنظر..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#8C6D53]/30 focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#2C221E', color: '#E6D5C3' }}
                >
                  <Send className="w-4 h-4" />
                  <span>ثبت درخواست مشاوره</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
