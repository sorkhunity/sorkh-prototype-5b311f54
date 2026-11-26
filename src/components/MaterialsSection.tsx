import React, { useState } from 'react';
import { Material, MaterialCategory, ROOM_LABELS } from '../types';
import { ShoppingBag, Check, Search, Filter } from 'lucide-react';

interface MaterialsSectionProps {
  materials?: Material[];
  onAddToCart: (material: Material) => void;
}

export const MaterialsSection: React.FC<MaterialsSectionProps> = ({ materials = [], onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const safeMaterials = Array.isArray(materials) ? materials : [];

  const categories: { key: MaterialCategory | 'all'; label: string }[] = [
    { key: 'all', label: 'همه مصالح' },
    { key: 'stone_ceramic', label: 'سنگ و سرامیک' },
    { key: 'wood_parquet', label: 'چوب و پارکت' },
    { key: 'faucets', label: 'شیرآلات' },
    { key: 'paint_coating', label: 'رنگ و پوشش' },
    { key: 'lighting', label: 'نورپردازی' },
    { key: 'furniture_decor', label: 'مبلمان و دکور' }
  ];

  const filteredMaterials = safeMaterials.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item: Material) => {
    onAddToCart(item);
    setAddedIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="materials">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#2C221E' }}>
          مصالح و متریال‌های طبیعی و باکیفیت
        </h2>
        <p className="text-base sm:text-lg" style={{ color: '#8C6D53' }}>
          انتخاب دقیق بهترین متریال‌های ساختمانی و دکوراتیو با هارمونی گرم و آرامش‌بخش برای پروژه‌های شما.
        </p>

        {/* Search & Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D53]" />
            <input
              type="text"
              placeholder="جستجوی متریال (مثلا ترموود، سنگ...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2"
              style={{ borderColor: '#8C6D53', color: '#2C221E' }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === cat.key ? 'shadow-md' : 'hover:bg-[#8C6D53]/10'
              }`}
              style={{
                backgroundColor: selectedCategory === cat.key ? '#8C6D53' : 'transparent',
                color: selectedCategory === cat.key ? '#E6D5C3' : '#2C221E',
                borderColor: '#8C6D53',
                borderWidth: selectedCategory === cat.key ? '0' : '1px'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMaterials.map(item => {
          const isAdded = addedIds[item.id];
          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#8C6D53]/20 flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div className="relative h-56 overflow-hidden bg-[#E6D5C3]/30">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#2C221E]/80 backdrop-blur-md text-[#E6D5C3] px-3 py-1 rounded-full text-xs font-semibold">
                  {item.unit}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold" style={{ color: '#2C221E' }}>
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#2C221E]/70 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#8C6D53]/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#8C6D53] block">قیمت واحد</span>
                    <span className="text-base font-extrabold" style={{ color: '#2C221E' }}>
                      {(item.price ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal">تومان</span>
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(item)}
                    className={`px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-all shadow-md ${
                      isAdded 
                        ? 'bg-green-700 text-white' 
                        : 'bg-[#2C221E] text-[#E6D5C3] hover:bg-[#8C6D53]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>اضافه شد</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>افزودن نمونه</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="text-center py-12 text-[#8C6D53]">
          متریالی با این مشخصات یافت نشد.
        </div>
      )}
    </section>
  );
};
