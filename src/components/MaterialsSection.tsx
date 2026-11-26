import React from 'react';
import { MaterialCategory, MaterialItem } from '../types';
import { Layers, Sparkles } from 'lucide-react';

interface MaterialsSectionProps {
  categories: MaterialCategory[];
  materials: MaterialItem[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export default function MaterialsSection({
  categories,
  materials,
  selectedCategory,
  onSelectCategory,
}: MaterialsSectionProps) {
  const filteredMaterials = selectedCategory === 'all'
    ? materials
    : materials.filter((m) => m.categoryId === selectedCategory);

  return (
    <div className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#8C6D53]/15 text-[#8C6D53] mb-3">
          <Layers className="w-4 h-4" />
          کیفیت ممتاز متریال
        </span>
        <h2 className="text-3xl font-bold font-serif text-[#2C221E] mb-3">
          مواد اولیه و متریال طبیعی
        </h2>
        <p className="text-sm text-[#2C221E]/75 leading-relaxed">
          ما در طراحی و اجرای پروژه‌های معماری داخلی و مبلمان، تنها از مرغوب‌ترین و پایدارترین متریال طبیعی استفاده می‌کنیم.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#8C6D53] text-[#E6D5C3] shadow-md'
                : 'bg-white/60 text-[#2C221E] hover:bg-white border border-[#8C6D53]/20'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((material) => (
          <div
            key={material.id}
            className="group bg-white/80 backdrop-blur-sm border border-[#8C6D53]/20 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#E6D5C3]">
              <img
                src={material.image}
                alt={material.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#8C6D53] shadow-sm">
                {material.sustainabilityScore}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold font-serif text-[#2C221E] mb-1.5">
                  {material.name}
                </h3>
                <p className="text-xs text-[#2C221E]/75 leading-relaxed mb-4">
                  {material.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#8C6D53]/10 flex items-center justify-between text-xs text-[#8C6D53] font-medium">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  استاندارد پایداری محیطی
                </span>
                <span>تایید شده</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
