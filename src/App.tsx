import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Sofa, Palette, ShoppingBag, Bookmark, Heart, MessageSquare, 
  Search, Plus, Trash2, Edit3, X, Check, AlertCircle, ChevronLeft, 
  ArrowRight, Star, ShieldCheck, Sun, Moon, Info, Send, RefreshCw
} from 'lucide-react';
import { 
  MATERIAL_CATEGORIES, ROOM_LABELS, MaterialItem, ProjectItem, ProductItem 
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'studio' | 'materials' | 'shop' | 'projects'>('home');
  const [toast, setToast] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; title: string; message: string; onConfirm: () => void } | null>(null);
  
  // Custom design requests state using DB or local state
  const [customRequests, setCustomRequests] = useState<any[]>([]);
  const [newReqTitle, setNewReqTitle] = useState('');
  const [newReqDesc, setNewReqDesc] = useState('');
  const [newReqRoom, setNewReqRoom] = useState('living');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // AI consultant state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Cart / Saved items
  const [cart, setCart] = useState<{ product: ProductItem; quantity: number }[]>([]);
  const [savedMaterials, setSavedMaterials] = useState<string[]>([]);

  useEffect(() => {
    // Load custom requests from DB if available, fallback to mock
    try {
      db.list('design_requests', { order: { field: 'created_at', dir: 'desc' } })
        .then(rows => {
          if (rows && rows.length > 0) {
            setCustomRequests(rows);
          } else {
            // Seed initial sample
            setCustomRequests([
              { id: '1', title: 'طراحی نشیمن مدرن مینیمال', room: 'نشیمن و پذیرایی', description: 'استفاده از چوب ترمووود و رنگ‌های خنثی با نورپردازی گرم', status: 'در حال بررسی', created_at: new Date().toISOString() }
            ]);
          }
        })
        .catch(() => {
          setCustomRequests([
            { id: '1', title: 'طراحی نشیمن مدرن مینیمال', room: 'نشیمن و پذیرایی', description: 'استفاده از چوب ترمووود و رنگ‌های خنثی با نورپردازی گرم', status: 'در حال بررسی', created_at: new Date().toISOString() }
          ]);
        });
    } catch {
      // ignore
    }
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReqTitle.trim() || !newReqDesc.trim()) {
      showToast('لطفاً عنوان و شرح درخواست را وارد کنید.');
      return;
    }
    setIsSubmitting(true);
    try {
      const newItem = {
        title: newReqTitle.trim(),
        room: ROOM_LABELS[newReqRoom] || 'نشیمن',
        description: newReqDesc.trim(),
        status: 'ثبت شده'
      };
      const created = await db.insert('design_requests', newItem);
      setCustomRequests(prev => [created, ...prev]);
      setNewReqTitle('');
      setNewReqDesc('');
      showToast('درخواست طراحی شما با موفقیت ثبت شد.');
    } catch {
      // Fallback local
      const localItem = {
        id: Date.now().toString(),
        title: newReqTitle.trim(),
        room: ROOM_LABELS[newReqRoom] || 'نشیمن',
        description: newReqDesc.trim(),
        status: 'ثبت شده',
        created_at: new Date().toISOString()
      };
      setCustomRequests(prev => [localItem, ...prev]);
      setNewReqTitle('');
      setNewReqDesc('');
      showToast('درخواست طراحی شما با موفقیت ثبت شد.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRequest = (id: string, title: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'حذف درخواست طراحی',
      message: `آیا از حذف درخواست «${title}» اطمینان دارید؟ این عمل غیرقابل بازگشت است.`,
      onConfirm: async () => {
        try {
          await db.remove('design_requests', id);
        } catch {
          // ignore
        }
        setCustomRequests(prev => prev.filter(r => r.id !== id));
        setConfirmModal(null);
        showToast('درخواست با موفقیت حذف شد.');
      }
    });
  };

  const handleAskAI = async () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResponse(null);
    try {
      const answer = await ai.generate(
        `شما طراح داخلی ارشد هستید. به این سوال کاربر در زمینه طراحی دکوراسیون داخلی با پالت رنگی گرم و طبیعی (چوب، کتان، نور ملایم) به زبان فارسی پاسخ حرفه‌ای و کاربردی بدهید: ${aiPrompt}`
      );
      setAiResponse(answer);
    } catch {
      setAiResponse('متأسفانه ارتباط با مشاور هوش مصنوعی برقرار نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-stone-100 text-stone-900 font-sans antialiased selection:bg-amber-200" dir="rtl">
      {/* Skip to content for keyboard users */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-stone-900 focus:text-white focus:rounded-lg m-2"
      >
        پرش به محتوای اصلی
      </a>

      {/* Toast Notification */}
      {toast && (
        <div aria-live="polite" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-stone-100 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-stone-700 animate-fade-in">
          <Info className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModal && confirmModal.isOpen && (
        <div 
          role="dialog" 
          aria-modal="true" 
          aria-label={confirmModal.title}
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmModal(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-amber-800">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                <AlertCircle className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="text-lg font-bold text-stone-900">{confirmModal.title}</h3>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed">{confirmModal.message}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button 
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 font-medium text-sm transition"
              >
                انصراف
              </button>
              <button 
                type="button"
                onClick={confirmModal.onConfirm}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium text-sm transition shadow-sm"
              >
                تایید و حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header & Navigation */}
      <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur border-b border-stone-800 text-stone-100 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center shadow-inner">
              <Sofa className="w-6 h-6 text-amber-100" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-amber-100">استودیو آرامش‌بخش</h1>
              <p className="text-xs text-amber-200/70">طراحی و دکوراسیون داخلی گرم و طبیعی</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-stone-800/80 p-1.5 rounded-2xl border border-stone-700/50">
            {[
              { id: 'home', label: 'معرفی استودیو', icon: Sparkles },
              { id: 'studio', label: 'درخواست طراحی', icon: MessageSquare },
              { id: 'materials', label: 'مواد و بافت‌ها', icon: Palette },
              { id: 'projects', label: 'پروژه‌های اجرا شده', icon: Bookmark },
              { id: 'shop', label: 'فروشگاه دکور', icon: ShoppingBag },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
                    isActive 
                      ? 'bg-amber-800 text-white shadow' 
                      : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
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
              aria-label="سبد خرید و محصولات ذخیره شده"
              className="relative p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 transition border border-stone-700 flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold hidden sm:inline">سبد ({cart.reduce((acc, i) => acc + i.quantity, 0)})</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="md:hidden flex items-center justify-around bg-stone-900 border-t border-stone-800 py-2.5 px-2">
          {[
            { id: 'home', label: 'خانه', icon: Sparkles },
            { id: 'studio', label: 'درخواست', icon: MessageSquare },
            { id: 'materials', label: 'متریال', icon: Palette },
            { id: 'projects', label: 'پروژه‌ها', icon: Bookmark },
            { id: 'shop', label: 'فروشگاه', icon: ShoppingBag },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                  isActive ? 'text-amber-400 bg-stone-800' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Landmark */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-fade-in">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-900 to-amber-950 text-white shadow-2xl border border-amber-900/40">
              <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                <img 
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                  alt="استودیو طراحی داخلی" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 p-8 sm:p-14 max-w-2xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-800/80 backdrop-blur text-amber-100 text-xs font-medium border border-amber-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>طبیعت گرم و آرامش‌بخش در فضای زندگی شما</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-amber-50">
                  خانه‌ای که در آن نفس می‌کشید و آرامش می‌یابید
                </h1>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  ما با تلفیق متریال‌های طبیعی مثل چوب گرم، کتان لطیف و نورپردازی ملایم، فضایی هماهنگ با روح شما خلق می‌کنیم.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab('studio')}
                    className="px-7 py-3.5 rounded-2xl bg-amber-700 hover:bg-amber-600 text-white font-medium text-sm transition shadow-lg shadow-amber-900/30 flex items-center gap-2"
                  >
                    <span>شروع مشاوره و طراحی</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('materials')}
                    className="px-7 py-3.5 rounded-2xl bg-stone-800/80 hover:bg-stone-700 text-stone-200 font-medium text-sm transition border border-stone-600"
                  >
                    مشاهده بافت‌ها و متریال
                  </button>
                </div>
              </div>
            </div>

            {/* AI Design Consultant Assistant Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  AI
                </div>
                <div>
                  <h2 className="text-lg font-bold text-stone-900">مشاور هوش مصنوعی دکوراسیون</h2>
                  <p className="text-xs text-stone-500">سوال خود را درباره چیدمان، نورپردازی یا رنگ‌بندی بپرسید</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  value={aiPrompt}
                  onChange={e => setAiPrompt(e.target.value)}
                  placeholder="مثلاً: چه رنگ پرده‌ای با مبلمان چوبی و کفپوش کرم هماهنگ است؟"
                  className="flex-1 px-4 py-3.5 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-700 text-sm"
                  onKeyDown={e => e.key === 'Enter' && handleAskAI()}
                />
                <button 
                  onClick={handleAskAI}
                  disabled={aiLoading}
                  className="px-6 py-3.5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-sm transition flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                >
                  {aiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>دریافت راهنمایی</span>
                </button>
              </div>

              {aiResponse && (
                <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-stone-800 text-sm leading-relaxed animate-fade-in space-y-2">
                  <div className="font-bold text-amber-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-700" />
                    <span>پاسخ مشاور استودیو:</span>
                  </div>
                  <p className="whitespace-pre-line">{aiResponse}</p>
                </div>
              )}
            </div>

            {/* Featured Inspiration Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'چوب طبیعی و ترمووود', desc: 'گرما و اصالت بخشیدن به دیوارها و کف‌پوش‌ها', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg' },
                { title: 'پارچه‌های کتان و مخمل', desc: 'لطافت و بافت دلنشین برای مبلمان و پرده‌ها', image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg' },
                { title: 'نورپردازی گرم و آرام', desc: 'ایجاد فضایی دعوت‌کننده و دور از تنش', image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 flex flex-col group hover:shadow-xl transition">
                  <div className="h-52 overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-stone-900 text-lg">{item.title}</h3>
                      <p className="text-stone-600 text-sm">{item.desc}</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('materials')}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-900 pt-3"
                    >
                      <span>اطلاعات بیشتر</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: STUDIO / DESIGN REQUESTS */}
        {activeTab === 'studio' && (
          <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-stone-900">ثبت درخواست پروژه طراحی داخلی</h2>
                <p className="text-stone-500 text-sm">جزئیات فضای خود را وارد کنید تا کارشناسان ما با شما تماس بگیرند.</p>
              </div>

              <form onSubmit={handleCreateRequest} className="space-y-4">
                <div>
                  <label htmlFor="req-title" className="block text-sm font-bold text-stone-700 mb-1.5">عنوان پروژه / فضا</label>
                  <input 
                    id="req-title"
                    type="text" 
                    value={newReqTitle}
                    onChange={e => setNewReqTitle(e.target.value)}
                    placeholder="مثلاً: طراحی سالن پذیرایی و نشیمن منزل"
                    className="w-full px-4 py-3 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-700 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="req-room" className="block text-sm font-bold text-stone-700 mb-1.5">انتخاب فضا</label>
                    <select 
                      id="req-room"
                      value={newReqRoom}
                      onChange={e => setNewReqRoom(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-700 text-sm bg-white"
                    >
                      {Object.entries(ROOM_LABELS).filter(([k]) => k !== 'all').map(([k, label]) => (
                        <option key={k} value={k}>{label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="req-desc" className="block text-sm font-bold text-stone-700 mb-1.5">شرح سلیقه و نیازها</label>
                  <textarea 
                    id="req-desc"
                    rows={4}
                    value={newReqDesc}
                    onChange={e => setNewReqDesc(e.target.value)}
                    placeholder="رنگ‌های مورد علاقه، سبک چوب، وجود گل و گیاه و نکات دیگر..."
                    className="w-full px-4 py-3 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-700 text-sm"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm transition shadow-lg shadow-amber-900/20 disabled:opacity-50"
                >
                  {isSubmitting ? 'در حال ثبت...' : 'ثبت درخواست طراحی جدید'}
                </button>
              </form>
            </div>

            {/* List of requests */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-6">
              <h3 className="text-lg font-bold text-stone-900">درخواست‌های ثبت شده شما ({customRequests.length})</h3>
              {customRequests.length === 0 ? (
                <p className="text-stone-500 text-sm text-center py-8">هنوز درخواستی ثبت نکرده‌اید.</p>
              ) : (
                <div className="space-y-4">
                  {customRequests.map(req => (
                    <div key={req.id} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">{req.room}</span>
                          <span className="text-xs text-stone-500">{new Date(req.created_at || Date.now()).toLocaleDateString('fa-IR')}</span>
                        </div>
                        <h4 className="font-bold text-stone-900 text-base">{req.title}</h4>
                        <p className="text-stone-600 text-sm leading-relaxed">{req.description}</p>
                      </div>
                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-200">{req.status}</span>
                        <button 
                          onClick={() => handleDeleteRequest(req.id, req.title)}
                          aria-label={`حذف ${req.title}`}
                          className="p-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-stone-200 transition shadow-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MATERIALS */}
        {activeTab === 'materials' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">کتابخانه بافت و متریال طبیعی</h2>
              <p className="text-stone-600 text-sm">متریال‌های اصیل ارگانیک که حس گرمای خانه را زنده نگه می‌دارند.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'چوب بلوط روس و ترمووود', cat: 'چوب طبیعی', desc: 'مقاوم، با بافت گرم و گره‌های طبیعی چشم‌نواز', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', texture: 'بافت زبر و طبیعی با رنگ عسلی تیره' },
                { name: 'پارچه کتان ارگانیک نخ پنبه', cat: 'پارچه و الیاف', desc: 'لطیف، تنفس‌پذیر و مناسب روکش مبلمان راحتی', image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg', texture: 'مات، نرم و با لطافت بالا' },
                { name: 'مرمر سفید رگه‌دار طبیعی', cat: 'سنگ‌های ساختمانی', desc: 'منحصر به فرد با رگه‌های خاکستری و کرم ملایم', image: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg', texture: 'صیقلی، سرد و لوکس' },
                { name: 'سفال و سرامیک دست‌ساز دست‌خاک', cat: 'دکوراتیو', desc: 'ظروف و گلدان‌های سرامیکی با لعاب مات کرم و قهوه‌ای', image: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg', texture: 'دست‌ساز با برجستگی‌های ظریف' },
                { name: 'فلز برنج پتینه‌کاری شده', cat: 'فلزات تزئینی', desc: 'جزئیات لوکس و کلاسیک برای پایه‌های میز و روشنایی', image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg', texture: 'نیمه‌براق با طیف طلایی گرم' },
              ].map((mat, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 flex flex-col group hover:shadow-xl transition">
                  <div className="h-48 overflow-hidden relative">
                    <img src={mat.image} alt={mat.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur text-white text-xs font-bold">
                      {mat.cat}
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-stone-900 text-lg">{mat.name}</h3>
                      <p className="text-stone-600 text-sm leading-relaxed">{mat.desc}</p>
                    </div>
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                      <span>{mat.texture}</span>
                      <button 
                        onClick={() => showToast(`متریال «${mat.name}» به لیست الهام شما اضافه شد.`)}
                        className="text-amber-800 hover:text-amber-900 font-bold"
                      >
                        ذخیره بافت
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">پروژه‌های اجرا شده استودیو</h2>
              <p className="text-stone-600 text-sm">نمونه‌های واقعی از تبدیل فضاهای مسکونی به خانه‌ای گرم و آرامش‌بخش.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'آپارتمان مسکونی نیاوران', style: 'مدرن و ارگانیک', area: '۱۶۰ متر مربع', designer: 'سارا احمدی', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', desc: 'استفاده گسترده از پنل‌های چوبی ترمو و مبلمان کتان کرم رنگ با نورپردازی مخفی.' },
                { title: 'ویلای کوهستانی لواسان', style: 'روستیک گرم', area: '۲۸۰ متر مربع', designer: 'رضا کریمی', image: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg', desc: 'تلفیق سنگ طبیعی کوهستان با چوب بلوط و شومینه‌های دیواری مدرن.' },
              ].map((proj, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-stone-200 flex flex-col group">
                  <div className="h-64 overflow-hidden relative">
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur px-3 py-1.5 rounded-xl text-white text-xs font-bold">
                      {proj.style}
                    </div>
                  </div>
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-stone-500">
                        <span>متراژ: {proj.area}</span>
                        <span>طراح: {proj.designer}</span>
                      </div>
                      <h3 className="font-bold text-stone-900 text-xl">{proj.title}</h3>
                      <p className="text-stone-600 text-sm leading-relaxed">{proj.desc}</p>
                    </div>
                    <button 
                      onClick={() => showToast(`جزئیات پروژه ${proj.title} بارگذاری شد.`)}
                      className="w-full py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-medium text-sm transition"
                    >
                      مشاهده تصاویر کامل پروژه
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SHOP & CART */}
        {activeTab === 'shop' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">فروشگاه لوازم دکوراتیو چوبی و پارچه‌ای</h2>
              <p className="text-stone-600 text-sm">اکسسوری‌های دست‌ساز و اصیل برای تکمیل گرمای خانه شما.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { id: 'p1', name: 'آباژور چوبی پایه خراطی شده', price: 2850000, room: 'نشیمن', rating: 4.8, image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
                { id: 'p2', name: 'کوسن کتان بافت‌دار طرح برگ', price: 680000, room: 'اتاق خواب', rating: 4.9, image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg' },
                { id: 'p3', name: 'گلدان سرامیکی دست‌ساز خاکی', price: 950000, room: 'دکوراتیو', rating: 4.7, image: '/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg' },
              ].map(product => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 flex flex-col group">
                  <div className="h-52 overflow-hidden relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur px-3 py-1 rounded-full text-white text-xs font-bold">
                      {product.room}
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-amber-600 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>{product.rating}</span>
                      </div>
                      <h3 className="font-bold text-stone-900 text-base">{product.name}</h3>
                      <p className="text-stone-900 font-bold text-base">{(product.price ?? 0).toLocaleString('fa-IR')} تومان</p>
                    </div>
                    <button 
                      onClick={() => {
                        setCart(prev => {
                          const existing = prev.find(i => i.product.id === product.id);
                          if (existing) {
                            return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
                          }
                          return [...prev, { product: product as any, quantity: 1 }];
                        });
                        showToast(`«${product.name}» به سبد خرید افزوده شد.`);
                      }}
                      className="w-full py-3 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm transition shadow-sm flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن به سبد خرید</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-800" />
                <span>سبد خرید شما</span>
              </h3>
              {cart.length === 0 ? (
                <p className="text-stone-500 text-sm text-center py-6">سبد خرید شما خالی است.</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 border border-stone-200">
                      <div className="flex items-center gap-3">
                        <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-stone-900 text-sm">{item.product.name}</h4>
                          <p className="text-stone-500 text-xs">{item.quantity} عدد × {(item.product.price ?? 0).toLocaleString('fa-IR')} تومان</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setCart(prev => prev.filter((_, i) => i !== idx));
                          showToast('محصول از سبد حذف شد.');
                        }}
                        aria-label={`حذف ${item.product.name}`}
                        className="p-2 rounded-xl bg-white text-rose-600 hover:bg-rose-50 border border-stone-200 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between font-bold text-stone-900">
                    <span>مجموع قابل پرداخت:</span>
                    <span className="text-lg text-amber-900">
                      {cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                  <button 
                    onClick={() => {
                      setConfirmModal({
                        isOpen: true,
                        title: 'ثبت نهایی سفارش',
                        message: 'آیا مایل به ثبت نهایی سفارش و اتصال به درگاه پرداخت امن هستید؟',
                        onConfirm: () => {
                          setCart([]);
                          setConfirmModal(null);
                          showToast('سفارش شما با موفقیت ثبت شد. از خریدتان سپاسگزاریم!');
                        }
                      });
                    }}
                    className="w-full py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm transition shadow-lg shadow-emerald-900/20"
                  >
                    تایید و پرداخت نهایی
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-800 flex items-center justify-center text-white font-bold">
              <Sofa className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-stone-200 text-sm">استودیو طراحی داخلی آرامش‌بخش</p>
              <p className="text-xs text-stone-500">طبیعت گرم و آرامش‌بخش در کنار شما</p>
            </div>
          </div>
          <p className="text-xs text-stone-500">تمامی حقوق محفوظ است © ۱۴۰۳</p>
        </div>
      </footer>
    </div>
  );
}
