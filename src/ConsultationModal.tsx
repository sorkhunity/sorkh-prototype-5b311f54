import React, { useState } from 'react';
import { X, Phone, Calendar, CheckCircle2, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setDate('');
    setNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true" aria-label="درخواست مشاوره معماری">
      <div className="relative w-full max-w-lg bg-[#E6D5C3] rounded-2xl shadow-2xl border border-[#8C6D53]/30 p-6 md:p-8 text-[#2C221E]">
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full hover:bg-[#8C6D53]/20 text-[#2C221E] transition-colors"
          aria-label="بستن پنجره"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-[#8C6D53] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#2C221E]">درخواست شما ثبت شد</h3>
            <p className="text-[#2C221E]/80 text-sm max-w-sm mx-auto">
              کارشناسان طراحی داخلی گرم و آرامش‌بخش ما به زودی جهت هماهنگی زمان تماس با شما ارتباط خواهند گرفت.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 bg-[#8C6D53] text-white font-medium rounded-xl hover:bg-[#725742] transition-colors shadow"
            >
              بازگشت به سایت
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#8C6D53]/15 rounded-xl text-[#8C6D53]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2C221E]">درخواست مشاوره اختصاصی</h3>
                <p className="text-xs text-[#2C221E]/70">گفتگو با طراحان ارشد برای خلق فضای گرم و دلنشین</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-semibold text-[#2C221E] mb-1">
                  نام و نام خانوادگی <span className="text-red-600">*</span>
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سارا مرادی"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-[#8C6D53]/30 text-[#2C221E] placeholder:text-[#2C221E]/40 focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>

              <div>
                <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#2C221E] mb-1">
                  شماره تماس همراه <span className="text-red-600">*</span>
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-[#8C6D53]/30 text-[#2C221E] placeholder:text-[#2C221E]/40 focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>

              <div>
                <label htmlFor="consult-date" className="block text-xs font-semibold text-[#2C221E] mb-1">
                  تاریخ ترجیحی مشاوره
                </label>
                <input
                  id="consult-date"
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="مثال: شنبه آینده عصر"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-[#8C6D53]/30 text-[#2C221E] placeholder:text-[#2C221E]/40 focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                />
              </div>

              <div>
                <label htmlFor="consult-note" className="block text-xs font-semibold text-[#2C221E] mb-1">
                  توضیحات پروژه یا سبک دلخواه
                </label>
                <textarea
                  id="consult-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="چند خط درباره متراژ، کاربری یا سلیقه رنگی خود بنویسید..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-[#8C6D53]/30 text-[#2C221E] placeholder:text-[#2C221E]/40 focus:outline-none focus:ring-2 focus:ring-[#8C6D53] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#8C6D53] hover:bg-[#725742] text-white font-semibold rounded-xl shadow transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Phone className="w-4 h-4" />
                    <span>ثبت درخواست مشاوره رایگان</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
