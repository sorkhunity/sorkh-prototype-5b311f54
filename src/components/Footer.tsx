import React from 'react';
import { Home, Phone, Mail, MapPin, Instagram, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C221E] text-[#E6D5C3] pt-16 pb-12 border-t border-[#8C6D53]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#8C6D53]/20">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#8C6D53] flex items-center justify-center text-[#E6D5C3] font-bold text-xl shadow-md">
                ط
              </div>
              <span className="font-bold text-lg text-white">طبیعت آرامش‌بخش</span>
            </div>
            <p className="text-sm text-[#E6D5C3]/80 leading-relaxed">
              طراحی و اجرای دکوراسیون داخلی با الهطام از عناصر اصیل طبیعت، چوب گرم، و نور ملایم برای خلق فضایی آرام و دل‌نشین در خانه شما.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-base">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-[#E6D5C3]/80">
              <li>
                <a href="#projects" className="hover:text-white transition-colors">پروژه‌های اجرا شده</a>
              </li>
              <li>
                <a href="#materials" className="hover:text-white transition-colors">مجموعه متریال طبیعی</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">محاسبه‌گر هزینه طراحی</a>
              </li>
              <li>
                <a href="#consultation" className="hover:text-white transition-colors">درخواست مشاوره رایگان</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-base">ارتباط با ما</h4>
            <ul className="space-y-3 text-sm text-[#E6D5C3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C6D53] mt-1 flex-shrink-0" />
                <span>تهران، خیابان فرشته، مجتمع طراحی آرامش، پلاک ۴۲</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C6D53] flex-shrink-0" />
                <span dir="ltr">۰۲۱ - ۲۲۳۳ ۴۴۵۵</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C6D53] flex-shrink-0" />
                <span>info@warm-nature.ir</span>
              </li>
            </ul>
          </div>

          {/* Working Hours & Social */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-base">ساعات پاسخگویی</h4>
            <p className="text-sm text-[#E6D5C3]/80 leading-relaxed">
              شنبه تا چهارشنبه: ۹ صبح الی ۱۹<br />
              پنجشنبه‌ها: ۹ صبح الی ۱۴
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#instagram"
                className="w-10 h-10 rounded-xl bg-[#8C6D53]/30 hover:bg-[#8C6D53] flex items-center justify-center text-white transition-colors"
                aria-label="اینستاگرام"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E6D5C3]/60 gap-4">
          <p>© تمامی حقوق برای استودیوی طراحی طبیعت گرم و آرامش‌بخش محفوظ است.</p>
          <p className="flex items-center gap-1">
            <span>طراحی شده با</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-current" />
            <span>برای خانه‌های ایرانی</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
