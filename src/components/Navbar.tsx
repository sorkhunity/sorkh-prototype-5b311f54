import React from 'react';
import { UserPersona } from '../types';
import { ShoppingBag, Menu, X, User, Home, Sparkles, Layers, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  activePersona: UserPersona;
  personas: UserPersona[];
  onSelectPersona: (p: UserPersona) => void;
  cartCount: number;
  onOpenCart: () => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({
  activePersona,
  personas,
  onSelectPersona,
  cartCount,
  onOpenCart,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#E6D5C3]/90 backdrop-blur-md border-b border-[#8C6D53]/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#8C6D53] rounded-xl p-1">
          <div className="w-11 h-11 rounded-xl bg-[#8C6D53] flex items-center justify-center text-[#E6D5C3] shadow-md group-hover:scale-105 transition-transform">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <span className="font-bold text-lg text-[#2C221E] block leading-tight">معماری و دکور گرم</span>
            <span className="text-xs text-[#2C221E]/75 font-medium">خانه آرامش‌بخش شما</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2C221E]">
          <a href="#/" className="hover:text-[#8C6D53] transition-colors py-2 border-b-2 border-transparent hover:border-[#8C6D53]">صفحه اصلی</a>
          <a href="#/projects" className="hover:text-[#8C6D53] transition-colors py-2 border-b-2 border-transparent hover:border-[#8C6D53]">پروژه‌ها</a>
          <a href="#/materials" className="hover:text-[#8C6D53] transition-colors py-2 border-b-2 border-transparent hover:border-[#8C6D53]">متریال و بافت</a>
          <a href="#/studio" className="hover:text-[#8C6D53] transition-colors py-2 border-b-2 border-transparent hover:border-[#8C6D53] flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-[#8C6D53]" />
            استودیوی هوش مصنوعی
          </a>
        </nav>

        {/* Right Actions: Persona Selector & Cart */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#2C221E]/5 px-3 py-1.5 rounded-full border border-[#8C6D53]/30">
            <User className="w-4 h-4 text-[#8C6D53]" />
            <select 
              value={activePersona.id}
              onChange={(e) => {
                const found = personas.find(p => p.id === e.target.value);
                if (found) onSelectPersona(found);
              }}
              aria-label="انتخاب کاربر/پروفایل"
              className="bg-transparent text-xs font-semibold text-[#2C221E] focus:outline-none cursor-pointer"
            >
              {personas.map(p => (
                <option key={p.id} value={p.id} className="bg-[#E6D5C3] text-[#2C221E]">
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <button 
            onClick={onOpenCart}
            aria-label="باز کردن سبد خرید متریال"
            className="relative p-2.5 rounded-xl bg-[#8C6D53] text-[#E6D5C3] hover:bg-[#2C221E] transition-colors shadow-md flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs font-bold">سبد متریال</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#2C221E] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#E6D5C3]">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center gap-3">
          <button 
            onClick={onOpenCart}
            aria-label="سبد متریال"
            className="relative p-2 rounded-xl bg-[#8C6D53] text-[#E6D5C3]"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2C221E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="منوی موبایل"
            className="p-2.5 rounded-xl bg-[#8C6D53]/10 text-[#2C221E] border border-[#8C6D53]/30"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#E6D5C3] border-b border-[#8C6D53]/20 px-6 py-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-3 pb-4 border-b border-[#8C6D53]/20">
            <img src={activePersona.avatar} alt={activePersona.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#8C6D53]" />
            <div>
              <p className="font-bold text-sm text-[#2C221E]">{activePersona.name}</p>
              <p className="text-xs text-[#2C221E]/75">{activePersona.role}</p>
            </div>
          </div>
          <nav className="flex flex-col space-y-3 text-sm font-medium text-[#2C221E]">
            <a href="#/" onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#8C6D53]/10 rounded-lg">صفحه اصلی</a>
            <a href="#/projects" onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#8C6D53]/10 rounded-lg">پروژه‌های مسکونی</a>
            <a href="#/materials" onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#8C6D53]/10 rounded-lg">بانک متریال و بافت</a>
            <a href="#/studio" onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#8C6D53]/10 rounded-lg flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8C6D53]" />
              استودیوی هوش مصنوعی
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
