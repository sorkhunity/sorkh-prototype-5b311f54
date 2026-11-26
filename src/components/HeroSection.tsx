import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onExploreMaterials: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreProjects, onExploreMaterials }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 min-h-[70vh] flex items-center" style={{ backgroundColor: '#E6D5C3' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#8C6D53', color: '#E6D5C3' }}>
              <Sparkles className="w-4 h-4" />
              <span>معماری داخلی و طراحی دکوراسیون گرم و آرامش‌بخش</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight" style={{ color: '#2C221E' }}>
              خانه‌ای که روح شما را در آغوش می‌کشد
            </h1>
            
            <p className="text-lg sm:text-xl font-normal leading-relaxed max-w-2xl" style={{ color: '#2C221E', opacity: 0.85 }}>
              ما با ترکیب عناصر طبیعی چوب، سنگ، و بافت‌های گرم، فضایی هماهنگ با طبیعت ایجاد می‌کنیم که آرامش واقعی را به خانه شما هدیه می‌دهد.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold shadow-lg transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: '#2C221E', color: '#E6D5C3' }}
              >
                <span>مشاهده پروژه‌های طراحی</span>
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              
              <button
                onClick={onExploreMaterials}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-colors hover:bg-[#8C6D53]/10"
                style={{ borderColor: '#8C6D53', color: '#2C221E' }}
              >
                <span>مجموعه متریال طبیعی</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/40">
                <img
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg"
                  alt="طراحی داخلی آرامش‌بخش"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -start-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl border border-[#8C6D53]/20 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg" style={{ backgroundColor: '#8C6D53', color: '#E6D5C3' }}>
                    ۱۰۰٪
                  </div>
                  <div>
                    <h4 className="font-bold text-sm" style={{ color: '#2C221E' }}>متریال کاملاً طبیعی</h4>
                    <p className="text-xs text-neutral-600">سازگار با محیط زیست و سلامت انسان</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
