import React, { useState } from 'react';
import { Material, MaterialCategory, ROOM_LABELS } from '../types';
import { ShoppingBag, Check, Search, Filter } from 'lucide-react';

interface MaterialsSectionProps {
  materials: Material[];
  onAddToCart: (material: Material) => void;
}

export const MaterialsSection: React.FC<MaterialsSectionProps> = ({ materials, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const categories: { key: MaterialCategory | 'all'; label: string }[] = [
    { key: 'all', label: 'همه مصالح' },
    { key: 'wood', label: 'چوب و ترموود' },
    { key: 'stone', label: 'سنگ و سرامیک' },
    { key: 'fabric', label: 'پارچه و پرده' },
    { key: 'paint', label: 'رنگ و پوشش' },
    { key: 'lighting', label: 'نورپردازی' },
    { key: 'hardware', label: 'یراق‌آلات' }
  ];

  const filteredMaterials = materials.filter(item => {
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
              placeholder="جستجوی متریال (مثلا ترموود، کناف...)"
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

      {filteredMaterials.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#8C6D53]/20 shadow-sm">
          <p className="text-lg font-medium" style={{ color: '#2C221E' }}>موردی با این مشخصات یافت نشد.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 rounded-xl text-sm font-medium text-[#E6D5C3] bg-[#8C6D53]"
          >
            مشاهده همه مصالح
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMaterials.map((item) => {
            const isAdded = addedIds[item.id];
            return (
              <div
                key={item.id}
                className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 flex flex-col border border-[#8C6D53]/20"
              >
                <div className="relative h-52 overflow-hidden bg-[#E6D5C3]/30">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow" style={{ color: '#2C221E' }}>
                    {item.brand}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold mb-1" style={{ color: '#2C221E' }}>{item.name}</h3>
                    <p className="text-sm line-clamp-2" style={{ color: '#8C6D53' }}>{item.description}</p>
                  </div>

                  <div className="space-y-4 pt-2 border-t" style={{ borderColor: 'rgba(140, 109, 83, 0.2)' }}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#E6D5C3]/50 text-[#2C221E]">
                        مناسب: {ROOM_LABELS[item.roomSuitability] || item.roomSuitability}
                      </span>
                      <span className="text-base font-bold" style={{ color: '#2C221E' }}>
                        {(item.price ?? 0).toLocaleString('fa-IR')} تومان
                      </span>
                    </div>

                    <button
                      onClick={() => handleAdd(item)}
                      disabled={isAdded}
                      className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm ${
                        isAdded ? 'bg-green-700 text-white' : 'bg-[#8C6D53] text-[#E6D5C3] hover:bg-[#8C6D53]/90'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>به سبد اضافه شد</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>افزودن به سبد خرید متریال</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
