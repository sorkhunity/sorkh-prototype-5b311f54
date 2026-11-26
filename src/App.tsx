import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Sparkles, ShoppingBag, BookOpen, Layers, 
  Heart, Trash2, Plus, Edit3, X, Check, AlertCircle, 
  Search, Filter, ChevronLeft, ChevronRight, MessageSquare, 
  ArrowRight, ShieldCheck, Star, Eye, Send, RefreshCw, Menu
} from 'lucide-react';
import { 
  MATERIAL_CATEGORIES, MaterialItem, ProjectItem, 
  ProductItem, CartItem, ROOM_LABELS, MaterialCategory 
} from './types';

// Hosted images from catalog
const CATALOG_IMAGES = {
  workplace: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
  travel: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
  commerce: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
  food: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg',
};

const INITIAL_MATERIALS: Omit<MaterialItem, 'id'>[] = [
  {
    name: 'چوب بلوط ارغوانی روشن',
    category: 'wood',
    origin: 'اسپانیا',
    description: 'چوب طبیعی فرآوری‌شده با روغن گیاهی مقاوم در برابر رطوبت و خش‌افتادگی.',
    image: CATALOG_IMAGES.workplace,
    textureNote: 'بافت گرم با رگه‌های طبیعی منظم و لمس ابریشمی'
  },
  {
    name: 'پارچه کتان بافت‌دار طبیعی',
    category: 'fabric',
    origin: 'بلژیک',
    description: 'الیاف ۱۰۰٪ طبیعی با قابلیت تنفس بالا و مناسب برای مبلمان راحتی و کوسن.',
    image: CATALOG_IMAGES.travel,
    textureNote: 'برجسته، مات، مقاوم در برابر پرز دادن'
  },
  {
    name: 'مرمر سفید کارارا رگه‌دار',
    category: 'stone',
    origin: 'ایتالیا',
    description: 'سنگ طبیعی صیقلی با رگه‌های طوسی ملایم برای رویه میز و کانتر.',
    image: CATALOG_IMAGES.commerce,
    textureNote: 'خُنک، صیقلی، لوکس و بی‌نظیر در طرح'
  },
  {
    name: 'برنز پتینه‌خورده دست‌ساز',
    category: 'metal',
    origin: 'ایران',
    description: 'فلز برنج خالص با پوشش پتینه کهنه برای دستگیره‌ها و پایه‌های مبلمان.',
    image: CATALOG_IMAGES.food,
    textureNote: 'زبر و مات با اصالت سنتی مدرن'
  }
];

const INITIAL_PROJECTS: Omit<ProjectItem, 'id'>[] = [
  {
    title: 'آپارتمان نور و چوب در الهیه',
    style: 'اسکاندیناوی گرم',
    image: CATALOG_IMAGES.workplace,
    description: 'طراحی داخلی کامل سالن نشیمن و آشپزخانه با استفاده از متریال‌های طبیعی و رنگ‌های خاکی.',
    area: '۱۸۰ متر مربع',
    designer: 'سارا احمدی'
  },
  {
    title: 'ویلای کوهستانی لواسان',
    style: 'مینیمال ارگانیک',
    image: CATALOG_IMAGES.travel,
    description: 'ایجاد هارمونی بی‌نظیر میان فضای داخلی و طبیعت بیرون با پنجره‌های قدی و سنگ‌های بومی.',
    area: '۳۲۰ متر مربع',
    designer: 'علی راد'
  }
];

const INITIAL_PRODUCTS: Omit<ProductItem, 'id'>[] = [
  {
    name: 'مبل راحتی مدولار آرا',
    category: 'مبلمان',
    price: 48500000,
    image: CATALOG_IMAGES.workplace,
    description: 'مبل راحتی مدولار با پارچه کتان طبیعی و فوم سرد ارگونومیک.',
    room: 'living',
    rating: 4.9,
    inStock: true
  },
  {
    name: 'میز ناهارخوری بلوط چوبین',
    category: 'ناهارخوری',
    price: 29800000,
    image: CATALOG_IMAGES.travel,
    description: 'میز ۶ نفره چوب طبیعی با لبه‌های تراش‌خورده دستی.',
    room: 'dining',
    rating: 4.8,
    inStock: true
  },
  {
    name: 'آویز سقفی سرامیکی مینیمال',
    category: 'روشنایی',
    price: 6400000,
    image: CATALOG_IMAGES.commerce,
    description: 'چراغ آویز دست‌ساز سفالی با نور گرم و ملایم.',
    room: 'decor',
    rating: 4.7,
    inStock: true
  },
  {
    name: 'تخت خواب چوبی ارغوان',
    category: 'اتاق خواب',
    price: 36000000,
    image: CATALOG_IMAGES.food,
    description: 'تخت دو نفره سایز کویین با تاج پارچه‌ای کتان.',
    room: 'bedroom',
    rating: 4.9,
    inStock: false
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'materials' | 'projects' | 'shop' | 'ai' | 'consult'>('home');
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // UI states
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

  // Material Modal
  const [materialModal, setMaterialModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<MaterialItem | null>(null);
  const [matFormName, setMatFormName] = useState('');
  const [matFormCategory, setMatFormCategory] = useState<MaterialCategory>('wood');
  const [matFormOrigin, setMatFormOrigin] = useState('');
  const [matFormDesc, setMatFormDesc] = useState('');
  const [matFormTexture, setMatFormTexture] = useState('');

  // AI Design generator state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Load initial data from DB or seed
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const mats = await db.list('materials', { limit: 50 });
        if (mats.length === 0) {
          for (const m of INITIAL_MATERIALS) {
            await db.insert('materials', m);
          }
        }
        const freshMats = await db.list('materials', { limit: 50 });
        setMaterials(freshMats as MaterialItem[]);

        const projs = await db.list('projects', { limit: 50 });
        if (projs.length === 0) {
          for (const p of INITIAL_PROJECTS) {
            await db.insert('projects', p);
          }
        }
        const freshProjs = await db.list('projects', { limit: 50 });
        setProjects(freshProjs as ProjectItem[]);

        const prods = await db.list('products', { limit: 50 });
        if (prods.length === 0) {
          for (const pr of INITIAL_PRODUCTS) {
            await db.insert('products', pr);
          }
        }
        const freshProds = await db.list('products', { limit: 50 });
        setProducts(freshProds as ProductItem[]);

      } catch (err) {
        console.error(err);
        showToast('خطا در بارگذاری اطلاعات');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleOpenMaterialModal = (item?: MaterialItem) => {
    if (item) {
      setEditingMaterial(item);
      setMatFormName(item.name);
      setMatFormCategory(item.category);
      setMatFormOrigin(item.origin);
      setMatFormDesc(item.description);
      setMatFormTexture(item.textureNote);
    } else {
      setEditingMaterial(null);
      setMatFormName('');
      setMatFormCategory('wood');
      setMatFormOrigin('');
      setMatFormDesc('');
      setMatFormTexture('');
    }
    setMaterialModal(true);
  };

  const handleSaveMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matFormName.trim()) return;
    try {
      if (editingMaterial) {
        await db.update('materials', editingMaterial.id, {
          name: matFormName,
          category: matFormCategory,
          origin: matFormOrigin,
          description: matFormDesc,
          textureNote: matFormTexture,
        });
        showToast('متریال با موفقیت ویرایش شد');
      } else {
        await db.insert('materials', {
          name: matFormName,
          category: matFormCategory,
          origin: matFormOrigin || 'ایران',
          description: matFormDesc || 'توضیحات متریال',
          image: CATALOG_IMAGES.workplace,
          textureNote: matFormTexture || 'بافت استاندارد'
        });
        showToast('متریال جدید افزوده شد');
      }
      const updated = await db.list('materials', { limit: 50 });
      setMaterials(updated as MaterialItem[]);
      setMaterialModal(false);
    } catch (err) {
      console.error(err);
      showToast('خطا در ذخیره متریال');
    }
  };

  const handleDeleteMaterial = (id: string, name: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'حذف متریال',
      message: `آیا از حذف متریال «${name}» اطمینان دارید؟`,
      onConfirm: async () => {
        try {
          await db.remove('materials', id);
          const updated = await db.list('materials', { limit: 50 });
          setMaterials(updated as MaterialItem[]);
          showToast('متریال حذف شد');
        } catch (err) {
          console.error(err);
          showToast('خطا در حذف متریال');
        }
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const addToCart = (prod: ProductItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.product.id === prod.id);
      if (existing) {
        return prev.map(c => c.product.id === prod.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { product: prod, quantity: 1 }];
    });
    showToast(`«${prod.name}» به سبد خرید افزوده شد`);
  };

  const handleGenerateAi = async () => {
    if (!aiPrompt.trim()) return;
    try {
      setAiLoading(true);
      const res = await ai.generate(`طراح داخلی ارشد هستید. به زبان فارسی برای این ایده دکوراسیون یک پیشنهاد حرفه‌ای شامل سبک، پالت رنگی و چیدمان ارائه دهید: ${aiPrompt}`);
      setAiResult(res);
      showToast('پیشنهاد هوش مصنوعی آماده شد');
    } catch (err) {
      console.error(err);
      showToast('خطا در دریافت پاسخ هوش مصنوعی');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-stone-100 text-stone-900 font-sans selection:bg-amber-200" dir="rtl">
      {/* Skip to content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-amber-900 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        پرش به محتوای اصلی
      </a>

      {/* Toast Notification */}
      {toastMessage && (
        <aside aria-label="پیام سیستم" className="fixed bottom-6 left-6 z-50 bg-stone-900 text-stone-100 px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <Check className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </aside>
      )}

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div 
          role="dialog" 
          aria-modal="true" 
          aria-label={confirmModal.title}
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
        >
          <div 
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4 text-amber-800">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-stone-900">{confirmModal.title}</h3>
            </div>
            <p className="text-stone-600 text-sm mb-6 leading-relaxed">{confirmModal.message}</p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 transition text-sm font-medium"
              >
                انصراف
              </button>
              <button 
                onClick={confirmModal.onConfirm}
                className="px-5 py-2 rounded-xl bg-amber-800 hover:bg-amber-900 text-white transition text-sm font-medium shadow"
              >
                تایید و حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#E6D5C3]/95 backdrop-blur border-b border-[#8C6D53]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-white shadow-md">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#2C221E]">خانه آرام</span>
              <p className="text-xs text-[#8C6D53] font-medium">استودیو طراحی و دکوراسیون داخلی</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-white/60 p-1.5 rounded-2xl border border-[#8C6D53]/15 shadow-inner">
            {[
              { id: 'home', label: 'صفحه اصلی', icon: Home },
              { id: 'materials', label: 'متریال‌شناسی', icon: Layers },
              { id: 'projects', label: 'پروژه‌ها', icon: BookOpen },
              { id: 'shop', label: 'فروشگاه', icon: ShoppingBag },
              { id: 'ai', label: 'مشاور هوش مصنوعی', icon: Sparkles },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive 
                      ? 'bg-[#8C6D53] text-white shadow' 
                      : 'text-[#2C221E] hover:bg-white/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('shop')}
              className="relative p-2.5 rounded-xl bg-white/80 text-[#2C221E] hover:bg-white border border-[#8C6D53]/20 transition flex items-center gap-2"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5 text-[#8C6D53]" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-800 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex overflow-x-auto bg-[#E6D5C3] border-b border-[#8C6D53]/20 px-4 py-2 gap-2">
        {[
          { id: 'home', label: 'خانه' },
          { id: 'materials', label: 'متریال' },
          { id: 'projects', label: 'پروژه‌ها' },
          { id: 'shop', label: 'فروشگاه' },
          { id: 'ai', label: 'هوش مصنوعی' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition ${
              activeTab === t.id ? 'bg-[#8C6D53] text-white' : 'bg-white/60 text-[#2C221E]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Main Content Landmark */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <RefreshCw className="w-10 h-10 text-[#8C6D53] animate-spin" />
            <p className="text-[#8C6D53] text-sm">در حال آماده‌سازی فضای آرامش...</p>
          </div>
        ) : (
          <>
            {/* HOME TAB */}
            {activeTab === 'home' && (
              <div className="space-y-12">
                {/* Hero Section */}
                <div className="relative rounded-3xl overflow-hidden bg-[#2C221E] text-white p-8 md:p-16 shadow-2xl">
                  <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                    <img src={CATALOG_IMAGES.workplace} alt="دکوراسیون داخلی خانه گرم" className="w-full h-full object-cover" />
                  </div>
                  <div className="relative z-10 max-w-2xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8C6D53]/80 backdrop-blur text-stone-100 text-xs font-medium">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>طبیعت گرم و آرامش‌بخش در خانه‌ی شما</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">
                      معماری داخلی بر اساس اصالت متریال و آرامش درون
                    </h1>
                    <p className="text-stone-300 text-base md:text-lg leading-relaxed">
                      ما در استودیوی خانه آرام با ترکیب چوب طبیعی، الیاف ارگانیک و نورپردازی اصیل، فضایی هماهنگ با روان انسان خلق می‌کنیم.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <button 
                        onClick={() => setActiveTab('materials')}
                        className="px-6 py-3.5 bg-[#8C6D53] hover:bg-[#735843] text-white rounded-xl font-medium transition shadow-lg flex items-center gap-2"
                      >
                        <span>مرور متریال‌ها</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setActiveTab('ai')}
                        className="px-6 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur text-white border border-white/20 rounded-xl font-medium transition"
                      >
                        مشاوره هوشمند طراحی
                      </button>
                    </div>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">۰۱</div>
                    <h3 className="text-lg font-bold text-stone-900">متریال‌های اصیل ارگانیک</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">استفاده از چوب‌های طبیعی فرآوری‌شده، سنگ‌های معدنی و پارچه‌های کتان و مخمل اصیل.</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">۰۲</div>
                    <h3 className="text-lg font-bold text-stone-900">پالت رنگی گرم و زمین‌گرا</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">الهام گرفته از رنگ‌های بژ، خاکی، سفالی و چوبی برای القای نهایت آرامش و سکون.</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">۰۳</div>
                    <h3 className="text-lg font-bold text-stone-900">مشاوره هوش مصنوعی و انسانی</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">دستیار هوشمند طراحی و متخصصان دکوراسیون در کنار شما برای بهینه‌سازی فضا.</p>
                  </div>
                </div>

                {/* Featured Projects Preview */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-stone-900">پروژه‌های شاخص اخیر</h2>
                      <p className="text-stone-600 text-sm mt-1">نمونه‌های اجرا شده با سبک طبیعت‌گرا</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('projects')}
                      className="text-amber-800 hover:text-amber-900 font-medium text-sm flex items-center gap-1"
                    >
                      <span>مشاهده همه پروژه‌ها</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.slice(0, 2).map(project => (
                      <div key={project.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 flex flex-col group">
                        <div className="h-64 overflow-hidden relative">
                          <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                          <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur text-white text-xs px-3 py-1.5 rounded-full font-medium">
                            {project.style}
                          </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <h3 className="text-xl font-bold text-stone-900 mb-2">{project.title}</h3>
                            <p className="text-stone-600 text-sm leading-relaxed">{project.description}</p>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-stone-100 text-xs text-stone-500">
                            <span>متراژ: {project.area}</span>
                            <span>طراح: {project.designer}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MATERIALS TAB */}
            {activeTab === 'materials' && (
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
                  <div>
                    <h1 className="text-2xl font-bold text-stone-900">بانک متریال‌شناسی خانه آرام</h1>
                    <p className="text-stone-600 text-sm mt-1">شناخت دقیق بافت‌ها، اصالت و ویژگی‌های متریال‌های طبیعی</p>
                  </div>
                  <button 
                    onClick={() => handleOpenMaterialModal()}
                    className="px-5 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-xl font-medium transition shadow flex items-center gap-2 text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>افزودن متریال جدید</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {materials.map(mat => (
                    <div key={mat.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 flex flex-col group">
                      <div className="h-48 overflow-hidden relative">
                        <img src={mat.image} alt={mat.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-stone-900 text-xs px-3 py-1 rounded-full font-medium shadow">
                          {MATERIAL_CATEGORIES.find(c => c.id === mat.category)?.label || mat.category}
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-stone-900">{mat.name}</h3>
                            <span className="text-xs text-amber-800 font-medium bg-amber-50 px-2.5 py-1 rounded-lg">مبدا: {mat.origin}</span>
                          </div>
                          <p className="text-stone-600 text-sm leading-relaxed">{mat.description}</p>
                          <div className="p-3 bg-stone-50 rounded-xl text-xs text-stone-700 italic border border-stone-200">
                            {mat.textureNote}
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                          <button 
                            onClick={() => handleOpenMaterialModal(mat)}
                            className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg transition"
                            aria-label="ویرایش متریال"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteMaterial(mat.id, mat.name)}
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            aria-label="حذف متریال"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
                  <h1 className="text-2xl font-bold text-stone-900">پروژه‌های طراحی داخلی</h1>
                  <p className="text-stone-600 text-sm mt-1">مجموعه فضاهای مسکونی و ویلایی طراحی شده توسط استودیوی خانه آرام</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {projects.map(project => (
                    <div key={project.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 flex flex-col group">
                      <div className="h-72 overflow-hidden relative">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur text-white text-xs px-3.5 py-1.5 rounded-full font-medium">
                          {project.style}
                        </div>
                      </div>
                      <div className="p-6 space-y-4">
                        <h3 className="text-xl font-bold text-stone-900">{project.title}</h3>
                        <p className="text-stone-600 text-sm leading-relaxed">{project.description}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-stone-100 text-xs text-stone-500 font-medium">
                          <span>متراژ: {project.area}</span>
                          <span>طراح ارشد: {project.designer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SHOP TAB */}
            {activeTab === 'shop' && (
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-stone-900">فروشگاه مبلمان و دکوراسیون</h1>
                    <p className="text-stone-600 text-sm mt-1">محصولات دست‌ساز و ارگونومیک با متریال طبیعی</p>
                  </div>
                  {cart.length > 0 && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-2.5 rounded-2xl text-sm font-medium flex items-center gap-3">
                      <span>سبد خرید: {cart.reduce((s, c) => s + c.quantity, 0)} کالا</span>
                      <button 
                        onClick={() => {
                          setCart([]);
                          showToast('سفارش شما با موفقیت ثبت شد!');
                        }}
                        className="bg-amber-800 text-white px-3 py-1.5 rounded-xl text-xs hover:bg-amber-900 transition"
                      >
                        ثبت نهایی سفارش
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {products.map(product => (
                    <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 flex flex-col group">
                      <div className="h-52 overflow-hidden relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-stone-900 text-xs px-3 py-1 rounded-full font-medium shadow">
                          {product.category}
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="text-base font-bold text-stone-900">{product.name}</h3>
                          <p className="text-stone-600 text-xs leading-relaxed line-clamp-2">{product.description}</p>
                        </div>
                        <div className="space-y-3 pt-4 border-t border-stone-100">
                          <div className="flex items-center justify-between">
                            <span className="text-amber-900 font-bold text-sm">
                              {(product.price ?? 0).toLocaleString('fa-IR')} تومان
                            </span>
                            <div className="flex items-center gap-1 text-xs text-amber-700 font-medium">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>{product.rating}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => addToCart(product)}
                            className="w-full py-2.5 bg-[#8C6D53] hover:bg-[#735843] text-white rounded-xl text-xs font-medium transition shadow flex items-center justify-center gap-2"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            <span>افزودن به سبد خرید</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI CONSULTANT TAB */}
            {activeTab === 'ai' && (
              <div className="max-w-3xl mx-auto space-y-8 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
                <div className="text-center space-y-3">
                  <div className="w-14 h-14 bg-amber-50 text-amber-800 rounded-2xl mx-auto flex items-center justify-center shadow-inner">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h1 className="text-2xl font-bold text-stone-900">مشاور هوشمند دکوراسیون داخلی</h1>
                  <p className="text-stone-600 text-sm max-w-lg mx-auto">
                    ایده، متراژ یا سبک دلخواه خود را بنویسید تا هوش مصنوعی پالت رنگی، چیدمان و پیشنهاد متریال مناسب را برایتان طراحی کند.
                  </p>
                </div>

                <div className="space-y-4">
                  <label htmlFor="ai-prompt-input" className="block text-sm font-medium text-stone-800">
                    توضیح فضای مورد نظر شما:
                  </label>
                  <textarea 
                    id="ai-prompt-input"
                    rows={4}
                    value={aiPrompt}
                    onChange={e => setAiPrompt(e.target.value)}
                    placeholder="مثال: اتاق نشیمن ۲۵ متری با نورگیر جنوبی که می‌خواهم سبک اسکاندیناوی گرم با چوب بلوط داشته باشد..."
                    className="w-full p-4 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-800 text-sm text-stone-900"
                  />
                  <button 
                    onClick={handleGenerateAi}
                    disabled={aiLoading || !aiPrompt.trim()}
                    className="w-full py-3.5 bg-amber-800 hover:bg-amber-900 disabled:opacity-50 text-white rounded-xl font-medium transition shadow flex items-center justify-center gap-2 text-sm"
                  >
                    {aiLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>در حال تحلیل و طراحی...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>دریافت پیشنهاد هوشمند طراحی</span>
                      </>
                    )}
                  </button>
                </div>

                {aiResult && (
                  <div className="mt-8 p-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-4">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
                      <Sparkles className="w-5 h-5 text-amber-700" />
                      <span>پیشنهاد استودیوی هوش مصنوعی:</span>
                    </div>
                    <div className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap font-normal">
                      {aiResult}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Material Modal */}
      {materialModal && (
        <div 
          role="dialog" 
          aria-modal="true" 
          aria-label={editingMaterial ? 'ویرایش متریال' : 'افزودن متریال جدید'}
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setMaterialModal(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-stone-200 space-y-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">
                {editingMaterial ? 'ویرایش مشخصات متریال' : 'افزودن متریال جدید'}
              </h2>
              <button 
                onClick={() => setMaterialModal(false)}
                className="p-2 text-stone-400 hover:text-stone-600 rounded-full"
                aria-label="بستن پنجره"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMaterial} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="mat-name" className="block text-xs font-medium text-stone-700">نام متریال</label>
                <input 
                  id="mat-name"
                  type="text"
                  required
                  value={matFormName}
                  onChange={e => setMatFormName(e.target.value)}
                  placeholder="مثال: چوب گردوی کانادایی"
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm text-stone-900 focus:ring-2 focus:ring-amber-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="mat-category" className="block text-xs font-medium text-stone-700">دسته‌بندی</label>
                  <select 
                    id="mat-category"
                    value={matFormCategory}
                    onChange={e => setMatFormCategory(e.target.value as MaterialCategory)}
                    className="w-full p-3 rounded-xl border border-stone-300 text-sm text-stone-900 focus:ring-2 focus:ring-amber-800 focus:outline-none bg-white"
                  >
                    {MATERIAL_CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="mat-origin" className="block text-xs font-medium text-stone-700">مبدا / کشور</label>
                  <input 
                    id="mat-origin"
                    type="text"
                    value={matFormOrigin}
                    onChange={e => setMatFormOrigin(e.target.value)}
                    placeholder="مثال: ایتالیا"
                    className="w-full p-3 rounded-xl border border-stone-300 text-sm text-stone-900 focus:ring-2 focus:ring-amber-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mat-desc" className="block text-xs font-medium text-stone-700">توضیحات تکمیلی</label>
                <textarea 
                  id="mat-desc"
                  rows={3}
                  value={matFormDesc}
                  onChange={e => setMatFormDesc(e.target.value)}
                  placeholder="ویژگی‌های فیزیکی و کاربرد..."
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm text-stone-900 focus:ring-2 focus:ring-amber-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mat-texture" className="block text-xs font-medium text-stone-700">حس و بافت (Texture Note)</label>
                <input 
                  id="mat-texture"
                  type="text"
                  value={matFormTexture}
                  onChange={e => setMatFormTexture(e.target.value)}
                  placeholder="مثال: گرم، نرم و لمس طبیعی"
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm text-stone-900 focus:ring-2 focus:ring-amber-800 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setMaterialModal(false)}
                  className="px-5 py-2.5 rounded-xl text-stone-600 hover:bg-stone-100 transition text-sm font-medium"
                >
                  انصراف
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-amber-800 hover:bg-amber-900 text-white rounded-xl transition text-sm font-medium shadow"
                >
                  ذخیره متریال
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-12 mt-20 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-800 flex items-center justify-center text-white">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white text-lg">استودیو خانه آرام</span>
              <p className="text-xs text-stone-400">طراحی پایدار، اصالت متریال و آرامش فضای زندگی</p>
            </div>
          </div>
          <p className="text-xs text-stone-500">تمامی حقوق محفوظ است © ۱۴۰۳ خانه آرام.</p>
        </div>
      </footer>
    </div>
  );
}
