import React, { useState } from 'react';
import { X, Calendar, Phone, User, CheckCircle2 } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setDate('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="رزرو مشاوره طراحی">
      <div className="w-full max-w-md rounded-3xl bg-[#E6D5C3] p-6 sm:p-8 text-[#2C221E] shadow-2xl border border-[#8C6D53]/30 space-y-6 animate-fade-in">
        
        <div className="flex items-center justify-between pb-4 border-b border-[#8C6D53]/20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#8C6D53] text-white flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black">رزرو مشاوره طراحی</h3>
              <p className="text-xs text-[#8C6D53]">مشاوره تخصصی معماری داخلی و متریال</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[#8C6D53]/15 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#2C221E]">درخواست شما با موفقیت ثبت شد</h4>
            <p className="text-xs text-[#8C6D53]">کارشناسان ما به زودی جهت هماهنگی زمان مشاوره با شما تماس خواهند گرفت.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#2C221E] block">نام و نام خانوادگی</label>
              <div className="relative">
                <User className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-[#8C6D53]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="مثال: سارا محمدی"
                  className="w-full pr-11 pl-4 py-3 rounded-2xl bg-white border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#2C221E] block">شماره تماس</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-[#8C6D53]" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="مثال: 09123456789"
                  className="w-full pr-11 pl-4 py-3 rounded-2xl bg-white border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#2C221E] block">تاریخ پیشنهادی مشاوره</label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-[#8C6D53]" />
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-2xl bg-white border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#8C6D53] text-white rounded-2xl font-bold shadow hover:bg-[#2C221E] transition text-sm"
              >
                ثبت درخواست مشاوره
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
