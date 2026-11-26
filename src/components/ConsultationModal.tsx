import React, { useState, useEffect } from 'react';
import { PhoneCall, X, CheckCircle } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setName('');
        setPhone('');
        setNote('');
        onClose();
      }, 1500);
    }, 800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        role="dialog"
        aria-modal="true"
        aria-label="درخواست مشاوره تخصصی رایگان"
        className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative border border-[#E6D5C3]"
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

        {success ? (
          <div className="py-12 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 bg-[#E6D5C3]/50 text-[#8C6D53] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-[#2C221E]">درخواست شما با موفقیت ثبت شد</h4>
            <p className="text-sm text-[#2C221E]/70 max-w-xs mx-auto">
              کارشناسان ارشد طراحی داخلی آرامش تا ۲ ساعت آینده جهت هماهنگی بازدید تماس خواهند گرفت.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6D5C3]/40 text-[#8C6D53] text-xs font-medium mb-2">
                مشاوره رایگان معماری و طراحی
              </span>
              <h3 className="text-2xl font-bold text-[#2C221E]">درخواست مشاوره تخصصی</h3>
              <p className="text-sm text-[#2C221E]/70 mt-1">فرم زیر را تکمیل کنید تا با شما تماس بگیریم.</p>
            </div>

            <div>
              <label htmlFor="consult-name" className="block text-sm font-medium text-[#2C221E] mb-1.5">نام و نام خانوادگی</label>
              <input
                id="consult-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: سارا ناصری"
                className="w-full px-4 py-3 rounded-xl border border-[#E6D5C3] focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
              />
            </div>

            <div>
              <label htmlFor="consult-phone" className="block text-sm font-medium text-[#2C221E] mb-1.5">شماره تماس (موبایل)</label>
              <input
                id="consult-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="مثلاً: ۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full px-4 py-3 rounded-xl border border-[#E6D5C3] focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E]"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="consult-note" className="block text-sm font-medium text-[#2C221E]">توضیحات یا نوع پروژه</label>
                <span className="text-xs text-[#2C221E]/50">{note.length}/300 کاراکتر</span>
              </div>
              <textarea
                id="consult-note"
                maxLength={300}
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="مثلاً: بازسازی آشپزخانه و سالن پذیرایی ۱۲۰ متری..."
                className="w-full px-4 py-3 rounded-xl border border-[#E6D5C3] focus:outline-none focus:ring-2 focus:ring-[#8C6D53] text-[#2C221E] resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#8C6D53] hover:bg-[#725742] text-white font-medium rounded-xl transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>در حال ارسال درخواست...</span>
                </>
              ) : (
                <>
                  <span>ثبت درخواست مشاوره</span>
                  <PhoneCall className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
