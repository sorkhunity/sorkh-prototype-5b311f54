import React, { useState, useEffect } from 'react';
import { Calculator, X, CheckCircle, Sparkles } from 'lucide-react';

interface CostCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CostCalculatorModal: React.FC<CostCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [area, setArea] = useState('120');
  const [spaceType, setSpaceType] = useState('living');
  const [qualityLevel, setQualityLevel] = useState('standard');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculated, setCalculated] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const numArea = parseFloat(area) || 100;
  let multiplier = 1500000;
  if (qualityLevel === 'luxury') multiplier = 3500000;
  if (qualityLevel === 'eco') multiplier = 900000;

  const estimatedTotal = numArea * multiplier;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCalculated(true);
    }, 600);
  };

  const handleReset = () => {
    setCalculated(false);
    setArea('120');
    setSpaceType('living');
    setQualityLevel('standard');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        role="dialog"
        aria-modal="true"
        aria-label="محاسبه‌گر آنلاین هزینه طراحی داخلی"
        className="bg-white rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative border border-[#E6D5C3]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره"
          className="absolute start-6 top-6 text-[#2C221E]/60 hover:text-[#2C221E] w-10 h-10 rounded-full flex items-center justify-center bg-[#E6D5C3]/30 hover:bg-[#E6D5C3]/50 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#E6D5C3]/40 text-[#8C6D53] text-xs font-medium mb-2">
            برآورد هوشمند و شفاف
          </span>
          <h3 className="text-2xl font-bold text-[#2C221E]">محاسبه‌گر هزینه بازسازی و طراحی</h3>
          <p className="text-sm text-[#2C221E]/70 mt-1">متراژ و سطح کیفیت متریال مورد نظر خود را وارد کنید.</p>
        </div>

        {calculated ? (
          <div className="mt-6 py-6 px-6 bg-[#E6D5C3]/20 rounded-2xl border border-[#E6D5C3] space-y-4 animate-fadeIn text-center">
            <div className="w-14 h-14 bg-[#8C6D53] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm text-[#2C221E]/70">برآورد تقریبی هزینه اجرا و طراحی:</p>
              <div className="text-3xl font-extrabold text-[#2C221E] mt-2">
                {(estimatedTotal ?? 0).toLocaleString('fa-IR')} <span className="text-lg font-normal text-[#8C6D53]">تومان</span>
              </div>
              <p className="text-xs text-[#2C221E]/60 mt-1">
                این مبلغ شامل طراحی سه‌بعدی، خرید متریال و اجرای کامل با استاندارد آرامش می‌باشد.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-3 bg-white border border-[#8C6D53] text-[#8C6D53] font-medium rounded-xl hover:bg-[#E6D5C3]/20 transition"
              >
                محاسبه مجدد
              </button>
              <button
                type="button"
                onClick={() => {
                  setCalculated(false);
                  onClose();
                }}
                className="flex-1 py-3 bg-[#8C6D53] text-white font-medium rounded-xl hover:bg-[#725742] transition shadow-md"
              >
                تایید و بستن
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCalculate} className="mt-6 space-y-5">
            <div>
              <label htmlFor="calc-area" className="block text-sm font-medium text-[#2C221E] mb-1.5">متراژ فضا (متر مربع)</label>
              <input
                id="calc-area"
                type="number"
                min="10"
                max="2000"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#E6D5C3] focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
              />
            </div>

            <div>
              <label htmlFor="calc-space" className="block text-sm font-medium text-[#2C221E] mb-1.5">نوع کاربری فضا</label>
              <select
                id="calc-space"
                value={spaceType}
                onChange={(e) => setSpaceType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#E6D5C3] focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E] bg-white"
              >
                <option value="living">نشیمن و پذیرایی</option>
                <option value="kitchen">آشپزخانه مدرن</option>
                <option value="bedroom">اتاق خواب اصلی</option>
                <option value="villa">ویلای کامل</option>
              </select>
            </div>

            <div>
              <label htmlFor="calc-quality" className="block text-sm font-medium text-[#2C221E] mb-1.5">سطح کیفی متریال و اجرا</label>
              <select
                id="calc-quality"
                value={qualityLevel}
                onChange={(e) => setQualityLevel(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#8C6D53]/40 focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E] bg-white"
              >
                <option value="eco">اقتصادی و کاربردی</option>
                <option value="standard">استاندارد ممتاز (پیشنهادی)</option>
                <option value="luxury">لوکس و سفارشی</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#8C6D53] hover:bg-[#725742] text-white font-medium rounded-xl transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>در حال محاسبه...</span>
                </>
              ) : (
                <>
                  <span>محاسبه برآورد هزینه</span>
                  <Calculator className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
