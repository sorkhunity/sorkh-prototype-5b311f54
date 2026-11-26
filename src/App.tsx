import React, { useState, useEffect } from "react";
import { UserPersona, ProjectModel, CartItem, MaterialItem } from "./types";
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
  Zap
} from "lucide-react";

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || "#/");
  const [activePersona, setActivePersona] = useState<UserPersona>(mockPersonas[0]);
  const [projects, setProjects] = useState<ProjectModel[]>(mockProjects);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("همه");

  // Router listener
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#/");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Sync persona projects
  const currentProject = projects.find(p => p.personaId === activePersona.id) || projects[0];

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
  };

  const removeFromCart = (materialId: string) => {
    setCart(prev => prev.filter(item => item.material.id !== materialId));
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

  return (
    <div className="min-h-dvh flex flex-col bg-[#E6D5C3] text-[#2C221E] font-sans selection:bg-[#8C6D53] selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#E6D5C3]/95 backdrop-blur-md border-b border-[#8C6D53]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#2C221E] hover:bg-[#8C6D53]/10 rounded-xl transition"
              aria-label="منوی موبایل"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a href="#/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-[#2C221E] block">آرک‌فلو</span>
                <span className="text-xs text-[#8C6D53] font-medium block">هوش مصنوعی طراحی داخلی و بودجه</span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#8C6D53]/10 p-1.5 rounded-2xl border border-[#8C6D53]/20">
            <a 
              href="#/" 
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${currentHash === '#/' || currentHash === '' ? 'bg-[#8C6D53] text-white shadow-sm' : 'text-[#2C221E] hover:bg-[#8C6D53]/15'}`}
            >
              صفحه اصلی
            </a>
            <a 
              href="#/profiling" 
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${currentHash === '#/profiling' ? 'bg-[#8C6D53] text-white shadow-sm' : 'text-[#2C221E] hover:bg-[#8C6D53]/15'}`}
            >
              پروفایلینگ و پلان
            </a>
            <a 
              href="#/ai-engine" 
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${currentHash === '#/ai-engine' ? 'bg-[#8C6D53] text-white shadow-sm' : 'text-[#2C221E] hover:bg-[#8C6D53]/15'}`}
            >
              رندرهای هوش مصنوعی
            </a>
            <a 
              href="#/styles" 
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${currentHash === '#/styles' ? 'bg-[#8C6D53] text-white shadow-sm' : 'text-[#2C221E] hover:bg-[#8C6D53]/15'}`}
            >
              مقایسه سبک‌ها و متریال
            </a>
            <a 
              href="#/pricing" 
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${currentHash === '#/pricing' ? 'bg-[#8C6D53] text-white shadow-sm' : 'text-[#2C221E] hover:bg-[#8C6D53]/15'}`}
            >
              تعرفه‌ها
            </a>
          </nav>

          {/* Persona Switcher & Cart */}
          <div className="flex items-center gap-3">
            {/* Persona Switcher Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 bg-white/80 border border-[#8C6D53]/30 px-3.5 py-2 rounded-2xl text-xs font-medium text-[#2C221E] shadow-xs hover:bg-white transition">
                <img src={activePersona.avatar} alt={activePersona.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="hidden sm:inline font-bold">{activePersona.name}</span>
                <span className="text-[10px] bg-[#8C6D53]/15 text-[#8C6D53] px-1.5 py-0.5 rounded-md">{activePersona.role}</span>
              </button>
              <div className="absolute end-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#8C6D53]/20 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="text-xs font-bold text-[#8C6D53] px-3 py-1.5 mb-1">انتخاب پرسونا (نسخه نمایشی):</div>
                {mockPersonas.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setActivePersona(p)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-start transition ${activePersona.id === p.id ? 'bg-[#8C6D53]/15 text-[#2C221E] font-bold' : 'hover:bg-[#E6D5C3]/40 text-[#2C221E]'}`}
                  >
                    <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-bold">{p.name}</div>
                      <div className="text-[10px] text-[#8C6D53]">{p.role}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cart Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-[#8C6D53] text-white rounded-2xl shadow-md hover:bg-[#72543d] transition flex items-center justify-center"
              aria-label="سبد خرید متریال"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -end-1.5 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs md:hidden flex" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-72 bg-[#E6D5C3] h-full p-6 flex flex-col shadow-2xl border-e border-[#8C6D53]/20" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#8C6D53]/20">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#8C6D53] text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">آرک‌فلو</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#2C221E]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              <a 
                href="#/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium bg-[#8C6D53]/15 text-[#2C221E] flex items-center justify-between"
              >
                <span>صفحه اصلی</span>
                <ChevronLeft className="w-4 h-4 text-[#8C6D53]" />
              </a>
              <a 
                href="#/profiling" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium hover:bg-[#8C6D53]/10 text-[#2C221E] flex items-center justify-between"
              >
                <span>پروفایلینگ و پلان</span>
                <ChevronLeft className="w-4 h-4 text-[#8C6D53]" />
              </a>
              <a 
                href="#/ai-engine" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium hover:bg-[#8C6D53]/10 text-[#2C221E] flex items-center justify-between"
              >
                <span>رندرهای هوش مصنوعی</span>
                <ChevronLeft className="w-4 h-4 text-[#8C6D53]" />
              </a>
              <a 
                href="#/styles" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium hover:bg-[#8C6D53]/10 text-[#2C221E] flex items-center justify-between"
              >
                <span>مقایسه سبک‌ها و متریال</span>
                <ChevronLeft className="w-4 h-4 text-[#8C6D53]" />
              </a>
              <a 
                href="#/pricing" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium hover:bg-[#8C6D53]/10 text-[#2C221E] flex items-center justify-between"
              >
                <span>تعرفه‌ها و اشتراک</span>
                <ChevronLeft className="w-4 h-4 text-[#8C6D53]" />
              </a>
            </nav>

            <div className="mt-auto pt-6 border-t border-[#8C6D53]/20">
              <div className="bg-white/60 p-3 rounded-2xl">
                <div className="text-xs text-[#8C6D53] font-bold mb-1">پرسونای فعال:</div>
                <div className="font-bold text-sm">{activePersona.name}</div>
                <div className="text-xs text-[#2C221E]/80 mt-0.5">{activePersona.role}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Router */}
      <main className="flex-1 flex flex-col">
        {currentHash === '#/profiling' ? (
          <div className="max-w-7xl mx-auto px-4 py-8 w-full">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20">
              <div className="max-w-2xl mx-auto text-center mb-10">
                <span className="text-xs font-bold bg-[#8C6D53]/15 text-[#8C6D53] px-3 py-1.5 rounded-full inline-block mb-3">
                  موتور تطبیق سلیقه خانواده و تحلیل پلان
                </span>
                <h1 className="text-3xl font-bold text-[#2C221E] mb-3">پروفایلینگ هوشمند و آپلود پلان منزل</h1>
                <p className="text-[#2C221E]/80 text-sm">
                  اختلاف‌سلیقه اعضای خانواده را با هوش مصنوعی حل کنید و پلان معماری خود را برای رندرگیری سه بعدی بارگذاری نمایید.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Family Taste Quiz */}
                <div className="bg-[#E6D5C3]/30 p-6 rounded-2xl border border-[#8C6D53]/20">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#8C6D53]" />
                    <span>آزمون سلیقه خانواده ({activePersona.name})</span>
                  </h3>
                  <p className="text-xs text-[#2C221E]/80 mb-6">
                    {activePersona.challenge}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#2C221E] mb-2">سبک ترجیحی شما:</label>
                      <select className="w-full bg-white border border-[#8C6D53]/30 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]">
                        <option>اسکاندیناوی و مدرن گرم</option>
                        <option>مینیمال ژاپنی (Japandi)</option>
                        <option>کلاسیک نئوکلاسیک</option>
                        <option>مدرن لوکس شهری</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2C221E] mb-2">بودجه تقریبی بازسازی (تومان):</label>
                      <input 
                        type="text" 
                        defaultValue={(currentProject.budgetToman ?? 0).toLocaleString('fa-IR')}
                        className="w-full bg-white border border-[#8C6D53]/30 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2C221E] mb-2">اولویت اصلی خانواده:</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button type="button" className="p-3 bg-[#8C6D53] text-white text-xs font-bold rounded-xl text-center shadow-sm">
                          آرامش و سادگی
                        </button>
                        <button type="button" className="p-3 bg-white border border-[#8C6D53]/30 text-xs font-bold rounded-xl text-center hover:bg-[#8C6D53]/10">
                          لوکس و مجلل
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert('پروفایل سلیقه با موفقیت ذخیره شد! در حال انتقال به رندرهای هوش مصنوعی...')}
                      className="w-full mt-4 bg-[#8C6D53] hover:bg-[#72543d] text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                    >
                      <span>ثبت و تحلیل هوش مصنوعی سلیقه</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Floor Plan Upload */}
                <div className="bg-[#E6D5C3]/30 p-6 rounded-2xl border border-[#8C6D53]/20 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-[#8C6D53]" />
                      <span>بارگذاری نقشه و پلان معماری</span>
                    </h3>
                    <p className="text-xs text-[#2C221E]/80 mb-6">
                      تصویر پلان دو بعدی، فایل CAD یا عکس فضای خام را بارگذاری کنید تا هوش مصنوعی ابعاد و چیدمان را استخراج کند.
                    </p>

                    <div className="border-2 border-dashed border-[#8C6D53]/40 rounded-2xl p-8 text-center bg-white/50 hover:bg-white transition cursor-pointer">
                      <img src={currentProject.floorPlanImage} alt="پلان" className="w-full h-40 object-cover rounded-xl mb-4 shadow-sm" />
                      <span className="text-xs font-bold text-[#8C6D53] block mb-1">فایل فعلی: پلان واحد {currentProject.areaSqm} متری</span>
                      <span className="text-[10px] text-[#2C221E]/60">برای تغییر تصویر، فایل جدید را اینجا رها کنید</span>
                    </div>
                  </div>

                  <a 
                    href="#/ai-engine"
                    className="mt-6 w-full bg-white border border-[#8C6D53]/40 text-[#2C221E] hover:bg-[#8C6D53]/10 py-3.5 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 text-center"
                  >
                    <Sparkles className="w-4 h-4 text-[#8C6D53]" />
                    <span>مشاهده رندرهای هوش مصنوعی این پلان</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : currentHash === '#/ai-engine' ? (
          <div className="max-w-7xl mx-auto px-4 py-8 w-full">
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold bg-[#8C6D53]/15 text-[#8C6D53] px-3 py-1.5 rounded-full inline-block mb-2">
                  موتور رندرینگ عصبی آرک‌فلو
                </span>
                <h1 className="text-3xl font-bold text-[#2C221E]">رندرهای تمام‌صفحه و جعبه خرید متریال</h1>
                <p className="text-xs text-[#2C221E]/80 mt-1">تطبیق داده‌های سارا و علی با بودجه ریالی دقیق و برآورد بازار ایران.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white px-4 py-2 rounded-2xl border border-[#8C6D53]/30 text-xs font-bold">
                  <span>شاخص تضاد سلیقه خانواده: </span>
                  <span className="text-emerald-700 font-extrabold">{currentProject.conflictScore}٪ (بهبودیافته)</span>
                </div>
              </div>
            </div>

            {/* Renders Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {currentProject.renders.map((render) => (
                <div key={render.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-[#8C6D53]/25 flex flex-col">
                  <div className="relative group">
                    <img src={render.image} alt={render.title} className="w-full h-80 object-cover" />
                    <div className="absolute top-4 start-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold shadow-md">
                      {render.styleName}
                    </div>
                    <div className="absolute bottom-4 end-4 bg-[#8C6D53] text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-md">
                      انطباق سلیقه: {render.matchPercentage}٪
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-xl text-[#2C221E] mb-2">{render.title}</h3>
                      <p className="text-xs text-[#2C221E]/80 leading-relaxed mb-4">{render.description}</p>
                      
                      <div className="flex items-center justify-between p-3 bg-[#E6D5C3]/40 rounded-2xl mb-4">
                        <span className="text-xs font-bold">برآورد کل متریال این سبک:</span>
                        <span className="text-sm font-extrabold text-[#8C6D53]">
                          {(render.estimatedCostToman ?? 0).toLocaleString('fa-IR')} تومان
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-[#8C6D53] mb-3">متریال مصرفی در این رندر (آماده برای خرید):</h4>
                      <div className="space-y-2 mb-6">
                        {render.materials.map((mat) => (
                          <div key={mat.id} className="flex items-center justify-between p-2.5 bg-[#E6D5C3]/20 rounded-xl">
                            <div className="flex items-center gap-3">
                              <img src={mat.image} alt={mat.name} className="w-10 h-10 rounded-lg object-cover" />
                              <div>
                                <div className="text-xs font-bold">{mat.name}</div>
                                <div className="text-[10px] text-[#8C6D53]">{(mat.priceToman ?? 0).toLocaleString('fa-IR')} تومان / {mat.unit}</div>
                              </div>
                            </div>
                            <button
                              onClick={() => addToCart(mat)}
                              className="px-3 py-1.5 bg-[#8C6D53] text-white rounded-xl text-xs font-bold hover:bg-[#72543d] transition shadow-xs flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>افزودن</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        render.materials.forEach(m => addToCart(m));
                        alert('کل متریال این رندر به سبد خرید شما اضافه شد!');
                      }}
                      className="w-full bg-[#8C6D53] hover:bg-[#72543d] text-white py-3 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن کل پکیج متریال به سبد خرید</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : currentHash === '#/styles' ? (
          <div className="max-w-7xl mx-auto px-4 py-8 w-full">
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold bg-[#8C6D53]/15 text-[#8C6D53] px-3 py-1.5 rounded-full inline-block mb-2">
                  کاتالوگ جامع بازار متریال ایران
                </span>
                <h1 className="text-3xl font-bold text-[#2C221E]">داشبورد مقایسه سبک‌ها و لیست متریال</h1>
                <p className="text-xs text-[#2C221E]/80 mt-1">جستجوی هوشمند در میان ده‌ها متریال با قیمت روز به تومان.</p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#8C6D53] absolute start-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="جستجوی متریال..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white border border-[#8C6D53]/30 rounded-xl ps-9 pe-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#8C6D53] w-48"
                  />
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
              {['همه', 'کفپوش', 'دیوارپوش', 'سرامیک و سنگ', 'چوب و پنل', 'رنگ و پوشش', 'روشنایی'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${selectedCategory === cat ? 'bg-[#8C6D53] text-white shadow-sm' : 'bg-white text-[#2C221E] border border-[#8C6D53]/30 hover:bg-[#8C6D53]/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Materials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockMaterials
                .filter(m => selectedCategory === 'همه' || m.category === selectedCategory)
                .filter(m => searchQuery === '' || m.name.includes(searchQuery) || m.supplier.includes(searchQuery))
                .map(mat => (
                  <div key={mat.id} className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#8C6D53]/20 flex flex-col group hover:shadow-xl transition">
                    <div className="relative h-48 overflow-hidden">
                      <img src={mat.image} alt={mat.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <div className="absolute top-3 start-3 bg-white/90 px-3 py-1 rounded-xl text-[10px] font-bold shadow">
                        {mat.category}
                      </div>
                      <div className="absolute bottom-3 end-3 bg-[#8C6D53] text-white px-3 py-1 rounded-xl text-[10px] font-bold shadow">
                        {mat.supplier}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-sm text-[#2C221E] mb-2">{mat.name}</h3>
                        <div className="text-xs font-extrabold text-[#8C6D53] mb-4">
                          {(mat.priceToman ?? 0).toLocaleString('fa-IR')} تومان <span className="text-[10px] text-[#2C221E]/70 font-normal">/ {mat.unit}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart(mat)}
                        className="w-full bg-[#8C6D53] hover:bg-[#72543d] text-white py-2.5 rounded-xl font-bold text-xs shadow transition flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>افزودن به لیست خرید پروژه</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : currentHash === '#/pricing' ? (
          <div className="max-w-7xl mx-auto px-4 py-12 w-full">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold bg-[#8C6D53]/15 text-[#8C6D53] px-3 py-1.5 rounded-full inline-block mb-3">
                تعرفه‌ها و اشتراک‌های بازسازی
              </span>
              <h1 className="text-4xl font-bold text-[#2C221E] mb-3">سرمایه‌گذاری هوشمند برای خانه ایده‌آل</h1>
              <p className="text-xs text-[#2C221E]/80">
                با انتخاب اشتراک مناسب، از موتور هوش مصنوعی حل تعارض و تخفیف‌های ویژه متریال بهره‌مند شوید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockSubscriptionPlans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-3xl p-6 shadow-xl border flex flex-col justify-between relative ${plan.popular ? 'border-2 border-[#8C6D53] ring-4 ring-[#8C6D53]/10' : 'border-[#8C6D53]/20'}`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 start-1/2 -translate-x-1/2 bg-[#8C6D53] text-white text-[10px] px-3 py-1 rounded-full font-bold shadow">
                      محبوب‌ترین خانواده‌ها
                    </span>
                  )}
                  <div>
                    <h3 className="font-bold text-lg text-[#2C221E] mb-2">{plan.name}</h3>
                    <div className="text-2xl font-black text-[#8C6D53] mb-1">
                      {plan.priceToman === 0 ? 'رایگان' : `${(plan.priceToman ?? 0).toLocaleString('fa-IR')} تومان`}
                    </div>
                    <div className="text-[10px] text-[#2C221E]/60 mb-6">{plan.period}</div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#2C221E]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      if (plan.priceToman === 0) {
                        alert('پلن رایگان فعال است!');
                      } else {
                        alert(`هدایت به درگاه پرداخت تستی برای اشتراک ${plan.name} (${(plan.priceToman ?? 0).toLocaleString('fa-IR')} تومان)... پرداخت با موفقیت شبیه‌سازی شد!`);
                      }
                    }}
                    className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition ${plan.popular ? 'bg-[#8C6D53] text-white hover:bg-[#72543d]' : 'bg-[#E6D5C3]/40 text-[#2C221E] hover:bg-[#8C6D53]/20'}`}
                  >
                    {plan.priceToman === 0 ? 'شروع رایگان' : 'خرید اشتراک و فعال‌سازی'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Landing / Home View */
          <div className="flex-1 flex flex-col">
            {/* Hero Section */}
            <section className="relative py-16 md:py-24 overflow-hidden border-b border-[#8C6D53]/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 bg-[#8C6D53]/15 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#8C6D53]">
                      <Sparkles className="w-4 h-4" />
                      <span>پلتفرم هوشمند آرک‌فلو | حل تعارض سلیقه و بودجه بازسازی</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2C221E] tracking-tight leading-tight">
                      خانه‌ای که همه اعضای خانواده <span className="text-[#8C6D53]">آن را دوست دارند</span>
                    </h1>
                    <p className="text-sm sm:text-base text-[#2C221E]/80 leading-relaxed max-w-xl">
                      سارا و همسرش دیگر بر سر سبک مدرن و کلاسیک اختلاف ندارند. علی هم پیش از خرید مسکن، فضای نهایی را با بالاترین دقت و قیمت روز تومان تصور می‌کند.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <a 
                        href="#/profiling"
                        className="bg-[#8C6D53] hover:bg-[#72543d] text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-lg transition flex items-center gap-2"
                      >
                        <span>شروع پروفایلینگ و آپلود پلان</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a 
                        href="#/ai-engine"
                        className="bg-white/80 hover:bg-white text-[#2C221E] border border-[#8C6D53]/30 px-8 py-4 rounded-2xl font-bold text-sm shadow-sm transition flex items-center gap-2"
                      >
                        <Zap className="w-4 h-4 text-[#8C6D53]" />
                        <span>مشاهده رندرهای هوش مصنوعی</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#8C6D53]/20">
                      <div>
                        <div className="text-2xl font-black text-[#8C6D53]">۸۴٪</div>
                        <div className="text-xs text-[#2C221E]/70">کاهش اختلاف سلیقه</div>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-[#8C6D53]">۳.۴ میلیارد</div>
                        <div className="text-xs text-[#2C221E]/70">مدیریت بودجه بازسازی</div>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-[#8C6D53]">۱۰۰٪</div>
                        <div className="text-xs text-[#2C221E]/70">قیمت‌گذاری بازار ایران</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80">
                      <img 
                        src={mockProjects[0].renders[0].image} 
                        alt="رندر آرک‌فلو" 
                        className="w-full h-[420px] object-cover" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                        <span className="text-xs bg-[#8C6D53] px-3 py-1 rounded-xl w-fit font-bold mb-2">رندر زنده هوش مصنوعی</span>
                        <h3 className="font-bold text-lg">پروژه بازسازی سالن نشیمن سارا</h3>
                        <p className="text-xs text-white/80">انطباق سلیقه ۹۴٪ با بودجه ۳۵۰ میلیون تومان</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Persona Stories Section */}
            <section className="py-16 bg-[#E6D5C3]/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-3xl font-bold text-[#2C221E] mb-3">داستان کاربران آرک‌فلو</h2>
                  <p className="text-xs text-[#2C221E]/80">ببینید چگونه سارا و علی به کمک هوش مصنوعی چالش‌های مسکن خود را حل کردند.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {mockPersonas.map((persona) => (
                    <div key={persona.id} className="bg-white rounded-3xl p-8 shadow-xl border border-[#8C6D53]/20 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <img src={persona.avatar} alt={persona.name} className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                          <div>
                            <h3 className="font-bold text-lg text-[#2C221E]">{persona.name}</h3>
                            <span className="text-xs font-bold bg-[#8C6D53]/15 text-[#8C6D53] px-2.5 py-1 rounded-lg inline-block mt-1">
                              {persona.role}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3 mb-6 text-xs text-[#2C221E]/90">
                          <div className="bg-[#E6D5C3]/30 p-3 rounded-xl">
                            <span className="font-bold text-[#8C6D53] block mb-1">هدف اصلی:</span>
                            {persona.goal}
                          </div>
                          <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                            <span className="font-bold text-red-700 block mb-1">چالش اولیه:</span>
                            {persona.challenge}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setActivePersona(persona);
                          window.location.hash = "#/ai-engine";
                        }}
                        className="w-full bg-[#8C6D53] hover:bg-[#72543d] text-white py-3 rounded-xl font-bold text-xs shadow transition flex items-center justify-center gap-2"
                      >
                        <span>مشاهده پروژه و رندرهای {persona.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end" onClick={() => setIsCartOpen(false)}>
          <div className="w-full max-w-md bg-[#E6D5C3] h-full shadow-2xl p-6 flex flex-col justify-between border-s border-[#8C6D53]/30" onClick={e => e.stopPropagation()}>
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#8C6D53]/20 mb-6">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#8C6D53]" />
                  <span className="font-bold text-lg">سبد خرید متریال پروژه</span>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-[#2C221E]">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-[#8C6D53]/40 mx-auto mb-4" />
                  <h4 className="font-bold text-base mb-1">سبد خرید شما خالی است</h4>
                  <p className="text-xs text-[#2C221E]/70">از کاتالوگ متریال یا رندرهای هوش مصنوعی، مصالح مورد نظر را اضافه کنید.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pe-2">
                  {cart.map((item) => (
                    <div key={item.material.id} className="bg-white p-3.5 rounded-2xl shadow-xs border border-[#8C6D53]/20 flex items-center gap-3">
                      <img src={item.material.image} alt={item.material.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex-1">
                        <div className="font-bold text-xs mb-1">{item.material.name}</div>
                        <div className="text-[10px] text-[#8C6D53] font-bold mb-2">
                          {(item.material.priceToman * item.quantity).toLocaleString('fa-IR')} تومان
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => updateCartQuantity(item.material.id, -1)}
                            className="w-6 h-6 rounded-lg bg-[#E6D5C3] flex items-center justify-center text-xs font-bold hover:bg-[#8C6D53] hover:text-white transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.material.id, 1)}
                            className="w-6 h-6 rounded-lg bg-[#E6D5C3] flex items-center justify-center text-xs font-bold hover:bg-[#8C6D53] hover:text-white transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.material.id)}
                        className="text-red-600 hover:text-red-800 p-2"
                        aria-label="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-[#8C6D53]/20 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold">مجموع مبلغ متریال:</span>
                  <span className="font-black text-[#8C6D53] text-base">{(cartTotalToman ?? 0).toLocaleString('fa-IR')} تومان</span>
                </div>
                <button
                  onClick={() => {
                    alert(`فاکتور نهایی به مبلغ ${(cartTotalToman ?? 0).toLocaleString('fa-IR')} تومان ثبت شد. از خرید شما متشکریم!`);
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-[#8C6D53] hover:bg-[#72543d] text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>تکمیل خرید و ثبت سفارش متریال</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#2C221E] text-[#E6D5C3] py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#8C6D53] text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white">پلتفرم هوشمند آرک‌فلو</span>
            </div>
            <p className="text-xs text-[#E6D5C3]/80 leading-relaxed">
              طراحی داخلی، حل تعارض سلیقه خانواده و مدیریت بودجه بازسازی در ایران با هوش مصنوعی.
            </p>
          </div>

          <div className="flex flex-col md:items-center text-xs space-y-2 text-[#E6D5C3]/80">
            <a href="#/profiling" className="hover:text-white transition">پروفایلینگ و آپلود پلان</a>
            <a href="#/ai-engine" className="hover:text-white transition">رندرهای هوش مصنوعی</a>
            <a href="#/styles" className="hover:text-white transition">مقایسه سبک‌ها و متریال</a>
            <a href="#/pricing" className="hover:text-white transition">تعرفه‌های اشتراک</a>
          </div>

          <div className="text-xs text-[#E6D5C3]/70 md:text-end">
            <p className="mb-1">تمامی حقوق برای آرک‌فلو محفوظ است.</p>
            <p className="text-[10px] text-[#8C6D53]">نسخه پروتوتایپ تعاملی با داده‌های ریالی بازار ایران</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
