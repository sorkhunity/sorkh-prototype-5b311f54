import React, { useState, useEffect } from "react";
import { UserPersona, ProjectModel, CartItem, MaterialItem, ROOM_LABELS, STYLE_LABELS, CATEGORY_LABELS } from "./types";
import { mockPersonas, mockProjects, mockMaterials } from "./data/mockData";
import { 
  Home, 
  Sparkles, 
  Layers, 
  ShoppingBag, 
  CreditCard, 
  Menu, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  User, 
  ArrowRight, 
  Building2, 
  SlidersHorizontal,
  ChevronLeft,
  Trash2,
  Plus,
  Minus,
  HelpCircle,
  ShieldCheck,
  Zap,
  Check,
  Star,
  RefreshCw,
  Heart,
  Eye,
  Sliders
} from "lucide-react";

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || "#/");
  const [activePersona, setActivePersona] = useState<UserPersona>(mockPersonas[0]);
  const [projects, setProjects] = useState<ProjectModel[]>(mockProjects);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStyle, setSelectedStyle] = useState<string>("all");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Router listener
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#/");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const currentProject = projects.find(p => p.personaId === activePersona.id) || projects[0] || {
    id: 'proj_default',
    personaId: activePersona.id,
    title: 'پروژه بازسازی داخلی',
    room: 'living_room',
    totalBudget: 85000000,
    spentBudget: 59500000,
    status: 'active',
    familyMembers: [],
    items: [],
    conflictScore: 15,
    aiRecommendation: 'پیشنهاد هوش مصنوعی: هماهنگی متریال چوبی و نور گرم.'
  };

  const addToCart = (material: MaterialItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.material.id === material.id);
      if (existing) {
        return prev.map(item => 
          item.material.id === material.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { material, quantity: 1 }];
    });
    setIsCartOpen(true);
    showToast(`مورد «${material.name}» به سبد خرید اضافه شد.`);
  };

  const removeFromCart = (materialId: string) => {
    setCart(prev => prev.filter(item => item.material.id !== materialId));
    showToast("محصول از سبد خرید حذف شد.");
  };

  const updateCartQuantity = (materialId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.material.id === materialId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const cartTotalToman = cart.reduce((sum, item) => sum + (item.material.priceToman * item.quantity), 0);

  // Filter materials
  const filteredMaterials = mockMaterials.filter(mat => {
    const matchesCat = selectedCategory === "all" || mat.category === selectedCategory;
    const matchesStyle = selectedStyle === "all" || mat.style === selectedStyle;
    const matchesQuery = !searchQuery || mat.name.toLowerCase().includes(searchQuery.toLowerCase()) || mat.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesStyle && matchesQuery;
  });

  return (
    <div className="min-h-dvh flex flex-col bg-[#E6D5C3] text-[#2C221E] font-sans selection:bg-[#8C6D53] selection:text-white">
      {/* Toast */}
      {successToast && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#2C221E] text-[#E6D5C3] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#8C6D53]/30 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{successToast}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#E6D5C3]/95 backdrop-blur-md border-b border-[#8C6D53]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#2C221E] hover:bg-[#8C6D53]/10 rounded-xl transition"
              aria-label="منوی موبایل"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a href="#/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition">
                AF
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-[#2C221E]">آرک‌فلو</span>
                <span className="block text-[11px] text-[#8C6D53] font-semibold">طراحی هوشمند بازسازی</span>
              </div>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[#E6D5C3] border border-[#8C6D53]/20 px-3 py-1.5 rounded-full shadow-inner">
            <a href="#/" className={`px-4 py-2 rounded-full text-sm font-medium transition ${currentHash === '#/' || currentHash === '' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}>
              <Home className="w-4 h-4 inline-block ms-1.5" /> خانه
            </a>
            <a href="#/profile" className={`px-4 py-2 rounded-full text-sm font-medium transition ${currentHash === '#/profile' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}>
              <User className="w-4 h-4 inline-block ms-1.5" /> پروفایلینگ
            </a>
            <a href="#/ai-engine" className={`px-4 py-2 rounded-full text-sm font-medium transition ${currentHash === '#/ai-engine' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}>
              <Sparkles className="w-4 h-4 inline-block ms-1.5" /> هوش مصنوعی
            </a>
            <a href="#/materials" className={`px-4 py-2 rounded-full text-sm font-medium transition ${currentHash === '#/materials' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}>
              <Layers className="w-4 h-4 inline-block ms-1.5" /> متریال و سبک‌ها
            </a>
            <a href="#/pricing" className={`px-4 py-2 rounded-full text-sm font-medium transition ${currentHash === '#/pricing' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}>
              <CreditCard className="w-4 h-4 inline-block ms-1.5" /> تعرفه‌ها
            </a>
          </nav>

          {/* Persona Switcher & Cart */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-white/60 border border-[#8C6D53]/20 px-3 py-1.5 rounded-2xl">
              <img src={activePersona.avatar} alt={activePersona.name} className="w-7 h-7 rounded-full object-cover" />
              <div className="text-start">
                <div className="text-xs font-bold text-[#2C221E]">{activePersona.name}</div>
                <div className="text-[10px] text-[#8C6D53]">{activePersona.location}</div>
              </div>
              <select 
                aria-label="انتخاب پرسونا"
                value={activePersona.id}
                onChange={(e) => {
                  const p = mockPersonas.find(item => item.id === e.target.value);
                  if (p) {
                    setActivePersona(p);
                    showToast(`پرسونا به ${p.name} تغییر یافت.`);
                  }
                }}
                className="bg-transparent text-xs font-semibold text-[#8C6D53] outline-none cursor-pointer ms-1"
              >
                {mockPersonas.map(per => (
                  <option key={per.id} value={per.id}>{per.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-[#8C6D53] text-white rounded-2xl shadow hover:bg-[#745842] transition flex items-center gap-2"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-bold">سبد خرید</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden flex" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-72 bg-[#E6D5C3] h-full p-6 flex flex-col shadow-2xl border-e border-[#8C6D53]/20" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-6 border-b border-[#8C6D53]/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-white font-black text-lg">
                  AF
                </div>
                <div>
                  <span className="font-black text-[#2C221E]">آرک‌فلو</span>
                  <span className="block text-[10px] text-[#8C6D53]">طراحی هوشمند بازسازی</span>
                </div>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#2C221E]" aria-label="بستن منو">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="py-6 flex flex-col gap-2">
              <a href="#/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[#2C221E] hover:bg-[#8C6D53]/10">
                <Home className="w-5 h-5 text-[#8C6D53]" /> صفحه اصلی
              </a>
              <a href="#/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[#2C221E] hover:bg-[#8C6D53]/10">
                <User className="w-5 h-5 text-[#8C6D53]" /> پروفایلینگ هوشمند
              </a>
              <a href="#/ai-engine" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[#2C221E] hover:bg-[#8C6D53]/10">
                <Sparkles className="w-5 h-5 text-[#8C6D53]" /> موتور هوش مصنوعی
              </a>
              <a href="#/materials" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[#2C221E] hover:bg-[#8C6D53]/10">
                <Layers className="w-5 h-5 text-[#8C6D53]" /> متریال و مقایسه سبک‌ها
              </a>
              <a href="#/pricing" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[#2C221E] hover:bg-[#8C6D53]/10">
                <CreditCard className="w-5 h-5 text-[#8C6D53]" /> اشتراک‌ها و تعرفه‌ها
              </a>
            </div>

            <div className="mt-auto pt-6 border-t border-[#8C6D53]/20">
              <div className="text-xs font-bold text-[#8C6D53] mb-3">انتخاب پرسونا:</div>
              <div className="flex flex-col gap-2">
                {mockPersonas.map(per => (
                  <button
                    key={per.id}
                    onClick={() => {
                      setActivePersona(per);
                      setIsMobileMenuOpen(false);
                      showToast(`پرسونا به ${per.name} تغییر یافت.`);
                    }}
                    className={`flex items-center gap-3 p-2 rounded-xl text-start text-xs font-semibold transition ${activePersona.id === per.id ? 'bg-[#8C6D53] text-white' : 'bg-white/50 text-[#2C221E]'}`}
                  >
                    <img src={per.avatar} alt={per.name} className="w-6 h-6 rounded-full object-cover" />
                    <div>
                      <div>{per.name}</div>
                      <div className="text-[10px] opacity-80">{per.propertyType}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end" onClick={() => setIsCartOpen(false)}>
          <div className="w-full max-w-md bg-[#E6D5C3] h-full p-6 flex flex-col shadow-2xl border-s border-[#8C6D53]/20 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-6 border-b border-[#8C6D53]/20">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-[#8C6D53]" />
                <h3 className="text-lg font-bold text-[#2C221E]">سبد خرید متریال بازسازی</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-[#2C221E]" aria-label="بستن سبد خرید">
                <X className="w-6 h-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="py-16 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-[#8C6D53]/10 rounded-full flex items-center justify-center text-[#8C6D53] mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-[#2C221E] mb-1">سبد خرید شما خالی است</h4>
                <p className="text-sm text-[#2C221E]/70 max-w-xs mb-6">از بخش متریال یا رندرهای هوش مصنوعی، اقلام دلخواه خود را به پروژه اضافه کنید.</p>
                <a 
                  href="#/materials" 
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-[#8C6D53] text-white rounded-2xl font-semibold text-sm shadow hover:bg-[#745842] transition"
                >
                  مشاهده کاتالوگ متریال
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 py-6 flex flex-col gap-4 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.material.id} className="bg-white/70 border border-[#8C6D53]/20 rounded-2xl p-4 flex gap-4 items-center shadow-sm">
                      <img src={item.material.image} alt={item.material.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-[#2C221E]">{item.material.name}</h4>
                        <div className="text-xs text-[#8C6D53] mt-0.5">{(item.material.priceToman ?? 0).toLocaleString('fa-IR')} تومان / {item.material.unit}</div>
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center gap-2 bg-[#E6D5C3] border border-[#8C6D53]/30 rounded-xl px-2 py-1">
                            <button 
                              onClick={() => updateCartQuantity(item.material.id, -1)}
                              className="w-5 h-5 flex items-center justify-center text-[#2C221E] hover:bg-[#8C6D53]/20 rounded"
                              aria-label="کاهش تعداد"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold px-1">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.material.id, 1)}
                              className="w-5 h-5 flex items-center justify-center text-[#2C221E] hover:bg-[#8C6D53]/20 rounded"
                              aria-label="افزایش تعداد"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.material.id)}
                            className="text-red-600 hover:text-red-700 p-1.5"
                            title="حذف"
                            aria-label="حذف اقلام"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#8C6D53]/20">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-medium text-[#2C221E]/80">مجموع هزینه متریال:</span>
                    <span className="text-lg font-black text-[#2C221E]">{(cartTotalToman ?? 0).toLocaleString('fa-IR')} تومان</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      showToast("سفارش شما با موفقیت ثبت شد و به معمار تخصیص یافت.");
                      setCart([]);
                    }}
                    className="w-full py-4 bg-[#8C6D53] text-white rounded-2xl font-bold shadow-lg hover:bg-[#745842] transition flex items-center justify-center gap-2"
                  >
                    تایید نهایی و ارسال به معمار <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Content Router */}
      <main className="flex-1">
        {(currentHash === '#/' || currentHash === '') && (
          <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden py-16 lg:py-24 border-b border-[#8C6D53]/20 bg-gradient-to-b from-[#E6D5C3] to-[#dfcebc]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 flex flex-col gap-6 text-start">
                    <div className="inline-flex items-center gap-2 bg-[#8C6D53]/15 text-[#8C6D53] px-4 py-2 rounded-full text-xs font-bold w-fit border border-[#8C6D53]/30">
                      <Sparkles className="w-4 h-4" /> پلتفرم هوشمند حل تعارض سلیقه خانواده و مدیریت بودجه
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2C221E] leading-tight tracking-tight">
                      خانه‌ای ایده‌آل، <br />بدون اختلاف‌سلیقه و استرس بودجه
                    </h1>
                    <p className="text-lg text-[#2C221E]/80 leading-relaxed font-normal max-w-2xl">
                      با <span className="font-bold text-[#8C6D53]">آرک‌فلو</span>، سلیقه اعضای خانواده را با هوش مصنوعی ترکیب کنید، پیش‌نمایش رندرهای سه‌بعدی واقعی را ببینید و هزینه‌های بازسازی را تا آخرین تومان مدیریت کنید.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <a 
                        href="#/profile" 
                        className="px-8 py-4 bg-[#8C6D53] text-white rounded-2xl font-bold shadow-xl hover:bg-[#745842] transition flex items-center gap-3 text-base"
                      >
                        شروع پروفایلینگ خانواده <ArrowRight className="w-5 h-5" />
                      </a>
                      <a 
                        href="#/ai-engine" 
                        className="px-8 py-4 bg-white/70 text-[#2C221E] border border-[#8C6D53]/30 rounded-2xl font-bold hover:bg-white transition flex items-center gap-3 text-base shadow-sm"
                      >
                        موتور رندر هوش مصنوعی <Sparkles className="w-5 h-5 text-[#8C6D53]" />
                      </a>
                    </div>
                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#8C6D53]/20 mt-4">
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#2C221E]">۱۴۰+</div>
                        <div className="text-xs text-[#8C6D53] mt-1 font-semibold">پروژه موفق بازسازی</div>
                      </div>
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#2C221E]">٪۹۴</div>
                        <div className="text-xs text-[#8C6D53] mt-1 font-semibold">رضایت در تطبیق سلیقه</div>
                      </div>
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#2C221E]">تومان</div>
                        <div className="text-xs text-[#8C6D53] mt-1 font-semibold">شفافیت کامل هزینه‌ها</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 aspect-[4/3] group">
                      <img 
                        src={activePersona.avatar} 
                        alt={activePersona.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                        <span className="text-xs bg-[#8C6D53] text-white px-3 py-1 rounded-full w-fit mb-2 font-bold">{activePersona.propertyType} - {activePersona.location}</span>
                        <h3 className="text-xl font-black">{activePersona.name} ({activePersona.title})</h3>
                        <p className="text-xs text-white/80 mt-1">پروژه فعال: {currentProject.title}</p>
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-[#8C6D53]/20 max-w-xs flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#2C221E]">حل تعارض سلیقه</div>
                        <div className="text-[11px] text-[#8C6D53]">امتیاز تداخل: {currentProject.conflictScore}٪ (بهینه)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Persona Quick Stories */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-black text-[#2C221E]">داستان پرسوناهای آرک‌فلو</h2>
                <p className="text-sm text-[#2C221E]/70 mt-2">ببینید چگونه خانواده‌ها و خریداران مسکن چالش‌های بازسازی خود را حل کرده‌اند.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {mockPersonas.map((per, idx) => {
                  const proj = mockProjects.find(p => p.personaId === per.id) || mockProjects[0];
                  return (
                    <div 
                      key={per.id}
                      onClick={() => {
                        setActivePersona(per);
                        showToast(`پروفایل ${per.name} فعال شد.`);
                      }}
                      className={`cursor-pointer bg-white/70 border rounded-3xl p-6 shadow-md hover:shadow-xl transition flex flex-col justify-between ${activePersona.id === per.id ? 'border-[#8C6D53] ring-2 ring-[#8C6D53]/30 bg-white' : 'border-[#8C6D53]/20'}`}
                    >
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <img src={per.avatar} alt={per.name} className="w-14 h-14 rounded-2xl object-cover shadow" />
                          <div>
                            <h3 className="font-black text-base text-[#2C221E]">{per.name}</h3>
                            <span className="text-xs text-[#8C6D53] font-semibold">{per.title}</span>
                          </div>
                        </div>
                        <div className="text-xs text-[#2C221E]/80 space-y-1 mb-4">
                          <div>📍 مکان: <span className="font-semibold">{per.location}</span></div>
                          <div>🏠 ملک: <span className="font-semibold">{per.propertyType} ({per.areaSq} متر مربع)</span></div>
                          <div>💡 پروژه: <span className="font-semibold">{proj.title}</span></div>
                        </div>
                        <div className="p-3 bg-[#E6D5C3]/60 rounded-2xl text-xs text-[#2C221E] italic mb-4">
                          «{proj.aiRecommendation}»
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-[#8C6D53]/20 text-xs font-bold text-[#8C6D53]">
                        <span>مشاهده جزئیات و رندرها</span>
                        <ChevronLeft className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {currentHash === '#/profile' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#8C6D53]/20">
                <div className="w-12 h-12 rounded-2xl bg-[#8C6D53] text-white flex items-center justify-center font-bold">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[#2C221E]">پروفایلینگ هوشمند و تنظیم سلیقه خانواده</h2>
                  <p className="text-xs text-[#8C6D53]">اطلاعات سکونت و سلایق اعضا را برای تنظیم الگوریتم حل تعارض وارد کنید.</p>
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); showToast("اطلاعات پروفایل و اعضا با موفقیت ذخیره شد."); }} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="input-owner-name" className="block text-xs font-bold text-[#2C221E] mb-2">نام سرپرست خانوار / خریدار</label>
                    <input 
                      id="input-owner-name"
                      type="text" 
                      defaultValue={activePersona.name} 
                      className="w-full px-4 py-3 bg-[#E6D5C3]/40 border border-[#8C6D53]/30 rounded-2xl text-sm text-[#2C221E] focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="input-property-location" className="block text-xs font-bold text-[#2C221E] mb-2">منطقه و شهر ملک</label>
                    <input 
                      id="input-property-location"
                      type="text" 
                      defaultValue={activePersona.location} 
                      className="w-full px-4 py-3 bg-[#E6D5C3]/40 border border-[#8C6D53]/30 rounded-2xl text-sm text-[#2C221E] focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="input-property-type" className="block text-xs font-bold text-[#2C221E] mb-2">نوع ملک</label>
                    <input 
                      id="input-property-type"
                      type="text" 
                      defaultValue={activePersona.propertyType} 
                      className="w-full px-4 py-3 bg-[#E6D5C3]/40 border border-[#8C6D53]/30 rounded-2xl text-sm text-[#2C221E] focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="input-property-area" className="block text-xs font-bold text-[#2C221E] mb-2">متراژ بنا (متر مربع)</label>
                    <input 
                      id="input-property-area"
                      type="number" 
                      defaultValue={activePersona.areaSqm} 
                      className="w-full px-4 py-3 bg-[#E6D5C3]/40 border border-[#8C6D53]/30 rounded-2xl text-sm text-[#2C221E] focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                      required
                      min="20"
                      max="1000"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#8C6D53]/20">
                  <h3 className="font-bold text-sm text-[#2C221E] mb-3">اعضای خانواده و اولویت‌های سلیقه:</h3>
                  <div className="space-y-3">
                    {currentProject.familyMembers.map((fm, idx) => (
                      <div key={fm.id} className="bg-[#E6D5C3]/50 p-4 rounded-2xl border border-[#8C6D53]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <img src={fm.avatar} alt={fm.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <div className="font-bold text-sm text-[#2C221E]">{fm.name} ({fm.role})</div>
                            <div className="text-xs text-[#8C6D53]">سبک ترجیحی: {STYLE_LABELS[fm.preferredStyle]}</div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {fm.selectedLikes.map((like, i) => (
                            <span key={i} className="px-2.5 py-1 bg-white/80 border border-[#8C6D53]/20 text-[#2C221E] rounded-xl text-[11px] font-semibold">
                              {like}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit" 
                    className="px-8 py-4 bg-[#8C6D53] text-white rounded-2xl font-bold shadow-lg hover:bg-[#745842] transition flex items-center gap-2 text-sm"
                  >
                    <Check className="w-5 h-5" /> ذخیره و تحلیل هوش مصنوعی
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {currentHash === '#/ai-engine' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 bg-[#8C6D53]/15 text-[#8C6D53] px-4 py-2 rounded-full text-xs font-bold mb-3 border border-[#8C6D53]/30">
                <Sparkles className="w-4 h-4" /> موتور رندر هوش مصنوعی آرک‌فلو
              </div>
              <h2 className="text-3xl font-black text-[#2C221E]">پیش‌نمایش رندرهای سه‌بعدی و حل تعارض</h2>
              <p className="text-sm text-[#2C221E]/70 mt-2">تصویر فضای نهایی بازسازی شده بر اساس تلفیق سلایق {activePersona.name}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Main Render Canvas */}
              <div className="lg:col-span-8 bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-[#8C6D53]/20">
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/10] mb-6 group">
                  <img src={activePersona.avatar} alt="رندر هوش مصنوعی" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" /> رندر زنده هوش مصنوعی (نسخه ۲.۴)
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md text-white p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="text-xs text-amber-300 font-bold">نتیجه تحلیل تعارض سلیقه:</div>
                      <div className="text-sm font-semibold mt-0.5">{currentProject.aiRecommendation}</div>
                    </div>
                    <div className="bg-[#8C6D53] text-white px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap">
                      امتیاز تداخل: {currentProject.conflictScore}٪
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-between pt-2">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => showToast("رندر جدید با جزئیات نوری بهینه درخواست شد.")}
                      className="px-6 py-3 bg-[#8C6D53] text-white rounded-2xl font-bold text-sm shadow hover:bg-[#745842] transition flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" /> بازسازی رندر با هوش مصنوعی
                    </button>
                    <button 
                      onClick={() => showToast("طراحی به گالری پروژه افزوده شد.")}
                      className="px-6 py-3 bg-[#E6D5C3] border border-[#8C6D53]/30 text-[#2C221E] rounded-2xl font-bold text-sm hover:bg-white transition flex items-center gap-2"
                    >
                      <Heart className="w-4 h-4 text-red-600" /> ذخیره در پروژه
                    </button>
                  </div>
                  <div className="text-xs text-[#8C6D53] font-semibold">
                    بودجه کل: {(currentProject.totalBudget ?? 0).toLocaleString('fa-IR')} تومان
                  </div>
                </div>
              </div>

              {/* Sticky Buy Box / Materials sidebar */}
              <div className="lg:col-span-4 bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-[#8C6D53]/20 sticky top-28">
                <h3 className="font-black text-base text-[#2C221E] mb-4 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#8C6D53]" /> اقلام متریال استفاده شده در این رندر
                </h3>

                <div className="space-y-4 mb-6">
                  {currentProject.items.map(mat => (
                    <div key={mat.id} className="bg-[#E6D5C3]/40 border border-[#8C6D53]/20 rounded-2xl p-3 flex items-center gap-3">
                      <img src={mat.image} alt={mat.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-[#2C221E] truncate">{mat.name}</h4>
                        <div className="text-[11px] text-[#8C6D53] mt-0.5">{(mat.priceToman ?? 0).toLocaleString('fa-IR')} تومان</div>
                      </div>
                      <button 
                        onClick={() => addToCart(mat)}
                        className="p-2 bg-[#8C6D53] text-white rounded-xl hover:bg-[#745842] transition"
                        title="افزودن به سبد"
                        aria-label="افزودن به سبد خرید"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#8C6D53]/20">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-medium text-[#2C221E]">هزینه کل اقلام انتخابی:</span>
                    <span className="text-sm font-black text-[#2C221E]">
                      {currentProject.items.reduce((s, i) => s + i.priceToman, 0).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                  <button 
                    onClick={() => {
                      currentProject.items.forEach(mat => addToCart(mat));
                    }}
                    className="w-full py-3.5 bg-[#8C6D53] text-white rounded-2xl font-bold text-sm shadow hover:bg-[#745842] transition flex items-center justify-center gap-2"
                  >
                    افزودن همه اقلام به سبد خرید <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentHash === '#/materials' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-black text-[#2C221E]">کاتالوگ متریال و مقایسه سبک‌ها</h2>
                <p className="text-sm text-[#2C221E]/70 mt-1">انتخاب بر اساس قیمت تومانی، دوام و سازگاری با محیط زیست.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#8C6D53] absolute right-3.5 top-3.5" />
                  <input 
                    type="text" 
                    placeholder="جستجوی متریال..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 pr-10 pl-4 py-2.5 bg-white/80 border border-[#8C6D53]/30 rounded-2xl text-xs text-[#2C221E] focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                  />
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 bg-white/50 p-2 rounded-2xl border border-[#8C6D53]/20">
              <button 
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${selectedCategory === 'all' ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}
              >
                همه دسته‌ها
              </button>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <button 
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${selectedCategory === key ? 'bg-[#8C6D53] text-white shadow' : 'text-[#2C221E] hover:bg-[#8C6D53]/10'}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Materials Grid */}
            {filteredMaterials.length === 0 ? (
              <div className="py-20 text-center bg-white/40 rounded-3xl border border-[#8C6D53]/20">
                <AlertCircle className="w-12 h-12 text-[#8C6D53] mx-auto mb-3" />
                <h3 className="font-bold text-[#2C221E] text-base">موردی یافت نشد</h3>
                <p className="text-xs text-[#2C221E]/70 mt-1">لطفاً فیلتر جستجو یا دسته‌بندی را تغییر دهید.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredMaterials.map(mat => (
                  <div key={mat.id} className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-lg border border-[#8C6D53]/20 flex flex-col justify-between group hover:shadow-2xl transition">
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img src={mat.image} alt={mat.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-bold">
                          {CATEGORY_LABELS[mat.category]}
                        </div>
                        {mat.ecoFriendly && (
                          <div className="absolute top-3 left-3 bg-emerald-600 text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
                            🌱 دوستدار طبیعت
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-black text-base text-[#2C221E]">{mat.name}</h3>
                          <div className="flex items-center gap-1 text-amber-600 text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {mat.rating}
                          </div>
                        </div>
                        <p className="text-xs text-[#2C221E]/70 line-clamp-2 mb-4 leading-relaxed">{mat.description}</p>
                        <div className="flex items-center justify-between text-xs font-semibold text-[#8C6D53] bg-[#E6D5C3]/40 p-3 rounded-2xl mb-4">
                          <span>دوام: {mat.durabilityScore}٪</span>
                          <span>استایل: {STYLE_LABELS[mat.style]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t border-[#8C6D53]/10 mt-auto">
                      <div>
                        <div className="text-[10px] text-[#8C6D53]">قیمت هر {mat.unit}:</div>
                        <div className="text-sm font-black text-[#2C221E]">{(mat.priceToman ?? 0).toLocaleString('fa-IR')} تومان</div>
                      </div>
                      <button 
                        onClick={() => addToCart(mat)}
                        className="px-4 py-2.5 bg-[#8C6D53] text-white rounded-xl text-xs font-bold shadow hover:bg-[#745842] transition flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> افزودن
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentHash === '#/pricing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 bg-[#8C6D53]/15 text-[#8C6D53] px-4 py-2 rounded-full text-xs font-bold mb-3 border border-[#8C6D53]/30">
                <CreditCard className="w-4 h-4" /> پلن‌های اشتراک آرک‌فلو
              </div>
              <h2 className="text-4xl font-black text-[#2C221E]">تعرفه‌ها و اشتراک‌های تخصصی بازسازی</h2>
              <p className="text-sm text-[#2C221E]/70 mt-2">از پکیج رایگان تا دسترسی کامل سازمانی برای معماران و سازندگان مسکن.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Plan 1: Free */}
              <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#2C221E] mb-1">پلن رایگان</h3>
                  <p className="text-xs text-[#8C6D53] mb-6">مناسب آشنایی اولیه با ابزار</p>
                  <div className="text-3xl font-black text-[#2C221E] mb-6">۰ <span className="text-xs font-semibold text-[#8C6D53]">تومان</span></div>
                  <ul className="space-y-3 text-xs text-[#2C221E]/80 mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> دسترسی به ۳ متریال پایه</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> یک پروفایل خانواده</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> محاسبه تقریبی بودجه</li>
                  </ul>
                </div>
                <button 
                  onClick={() => showToast("پلن رایگان برای شما فعال است.")}
                  className="w-full py-3 bg-[#E6D5C3] border border-[#8C6D53]/30 text-[#2C221E] rounded-2xl font-bold text-xs hover:bg-white transition"
                >
                  پلن فعلی شما
                </button>
              </div>

              {/* Plan 2: Pro */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-[#8C6D53] flex flex-col justify-between relative transform lg:-translate-y-2">
                <div className="absolute -top-3 right-8 bg-[#8C6D53] text-white px-3 py-1 rounded-full text-[10px] font-bold">
                  پیشنهاد محبوب خانواده‌ها
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#2C221E] mb-1">پلن حرفه‌ای</h3>
                  <p className="text-xs text-[#8C6D53] mb-6">مناسب بازسازی کامل آپارتمان</p>
                  <div className="text-3xl font-black text-[#2C221E] mb-6">۲۹۹,۰۰۰ <span className="text-xs font-semibold text-[#8C6D53]">تومان / ماه</span></div>
                  <ul className="space-y-3 text-xs text-[#2C221E]/80 mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> موتور پیشرفته هوش مصنوعی رندر</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> حل تعارض سلیقه اعضای خانواده</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> کاتالوگ کامل متریال با قیمت تومانی</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> پشتیبانی مستقیم معمار</li>
                  </ul>
                </div>
                <button 
                  onClick={() => showToast("درگاه پرداخت تستی: پلن حرفه‌ای با موفقیت خریداری شد.")}
                  className="w-full py-3.5 bg-[#8C6D53] text-white rounded-2xl font-bold text-xs shadow-lg hover:bg-[#745842] transition"
                >
                  خرید اشتراک حرفه‌ای
                </button>
              </div>

              {/* Plan 3: Special */}
              <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#2C221E] mb-1">پلن ویژه</h3>
                  <p className="text-xs text-[#8C6D53] mb-6">مناسب پنتهاوس و پروژه‌های بزرگ</p>
                  <div className="text-3xl font-black text-[#2C221E] mb-6">۶۹۹,۰۰۰ <span className="text-xs font-semibold text-[#8C6D53]">تومان / ماه</span></div>
                  <ul className="space-y-3 text-xs text-[#2C221E]/80 mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> تمام امکانات پلن حرفه‌ای</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> جلسات مشاوره آنلاین اختصاصی</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> خروجی نقشه‌های اجرایی دقیق</li>
                  </ul>
                </div>
                <button 
                  onClick={() => showToast("درگاه پرداخت تستی: پلن ویژه با موفقیت خریداری شد.")}
                  className="w-full py-3 bg-[#8C6D53] text-white rounded-2xl font-bold text-xs shadow hover:bg-[#745842] transition"
                >
                  خرید اشتراک ویژه
                </button>
              </div>

              {/* Plan 4: Enterprise */}
              <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#2C221E] mb-1">پلن سازمانی</h3>
                  <p className="text-xs text-[#8C6D53] mb-6">مخصوص شرکت‌های معماری و انبوه‌سازان</p>
                  <div className="text-3xl font-black text-[#2C221E] mb-6">۲,۹۹۰,۰۰۰ <span className="text-xs font-semibold text-[#8C6D53]">تومان / ماه</span></div>
                  <ul className="space-y-3 text-xs text-[#2C221E]/80 mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> پنل مدیریت چندپروژه همزمان</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> دسترسی API اختصاصی معماران</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> مدیر حساب اختصاصی</li>
                  </ul>
                </div>
                <button 
                  onClick={() => showToast("درخواست اشتراک سازمانی ثبت شد. کارشناسان تماس می‌گیرند.")}
                  className="w-full py-3 bg-[#8C6D53] text-white rounded-2xl font-bold text-xs shadow hover:bg-[#745842] transition"
                >
                  تماس با واحد سازمانی
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#2C221E] text-[#E6D5C3] py-12 border-t border-[#8C6D53]/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-white font-black text-lg">
                  AF
                </div>
                <span className="text-xl font-black text-white">آرک‌فلو (ArkFlow)</span>
              </div>
              <p className="text-xs text-[#E6D5C3]/80 leading-relaxed">
                پلتفرم هوشمند طراحی داخلی، حل اختلاف سلیقه خانواده و مدیریت دقیق هزینه‌های بازسازی در ایران.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm text-white mb-3">دسترسی سریع</h4>
              <ul className="space-y-2 text-xs text-[#E6D5C3]/80">
                <li><a href="#/" className="hover:text-white transition">صفحه اصلی</a></li>
                <li><a href="#/profile" className="hover:text-white transition">پروفایلینگ هوشمند</a></li>
                <li><a href="#/ai-engine" className="hover:text-white transition">موتور هوش مصنوعی</a></li>
                <li><a href="#/materials" className="hover:text-white transition">کاتالوگ متریال</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-white mb-3">پرسوناهای نمونه</h4>
              <ul className="space-y-2 text-xs text-[#E6D5C3]/80">
                <li>سارا و علی (خانواده ونک)</li>
                <li>دکتر سهیلا مهدوی (پنتهاوس الهیه)</li>
                <li>آرش کیانی (استودیو سعادت‌آباد)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-white mb-3">پشتیبانی و تماس</h4>
              <p className="text-xs text-[#E6D5C3]/80 mb-2">تهران، بلوار میرداماد، برج آرک‌فلو</p>
              <p className="text-xs text-[#E6D5C3]/80">تلفن: ۰۲۱-۸۸۸۸۹۹۰۰</p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-xs text-[#E6D5C3]/60">
            تمامی حقوق محفوظ است © ۱۴۰۳ - پلتفرم هوشمند آرک‌فلو (ArkFlow).
          </div>
        </div>
      </footer>
    </div>
  );
}
