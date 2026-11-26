import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Check, Trash2, ArrowRight } from 'lucide-react';
import { Material } from '../types';

export interface CartItem extends Material {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Keyboard accessibility and focus management
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      onClearCart();
      setTimeout(() => {
        setSuccess(false);
        setIsCheckingOut(false);
        onClose();
      }, 2500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="absolute inset-y-0 end-0 max-w-full flex ps-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 bg-[#E6D5C3]/40 border-b border-[#8C6D53]/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#8C6D53] text-[#E6D5C3] flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#2C221E]">سبد سفارش مصالح</h2>
                <p className="text-xs text-[#8C6D53]">{cart.length} آیتم انتخاب شده</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#2C221E] hover:bg-[#8C6D53]/10 transition-colors"
              aria-label="بستن سبد"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {success ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#2C221E]">سفارش شما با موفقیت ثبت شد!</h3>
                <p className="text-sm text-[#8C6D53] max-w-xs mx-auto">
                  کارشناسان ما جهت هماهنگی ارسال و مشاوره نهایی به زودی با شما تماس خواهند گرفت.
                </p>
              </div>
            ) : isCheckingOut ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="text-xs text-[#8C6D53] flex items-center gap-1 hover:underline"
                  >
                    <ArrowRight className="w-3.5 h-3.5" /> بازگشت به سبد خرید
                  </button>
                  <h3 className="text-sm font-bold text-[#2C221E]">اطلاعات ارسال</h3>
                </div>

                <div className="space-y-1">
                  <label htmlFor="customer-name" className="block text-xs font-semibold text-[#2C221E]">
                    نام و نام خانوادگی <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: سارا محمدی"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="customer-phone" className="block text-xs font-semibold text-[#2C221E]">
                    شماره تماس همراه <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مثال: 09123456789"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="customer-address" className="block text-xs font-semibold text-[#2C221E]">
                    آدرس محل پروژه <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="customer-address"
                    required
                    rows={3}
                    maxLength={250}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="شهر، خیابان، پلاک..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#8C6D53]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D53] resize-none"
                  />
                  <div className="text-end text-[10px] text-[#8C6D53]">{address.length}/250 کاراکتر</div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-6 py-3 rounded-xl bg-[#8C6D53] text-[#E6D5C3] font-semibold text-sm hover:bg-[#2C221E] transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      در حال ثبت نهایی سفارش...
                    </>
                  ) : (
                    'تایید و ثبت نهایی سفارش'
                  )}
                </button>
              </form>
            ) : cart.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <ShoppingBag className="w-16 h-16 mx-auto text-[#8C6D53]/30" />
                <p className="text-sm text-[#8C6D53]">سبد سفارش شما خالی است.</p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl border border-[#8C6D53] text-[#8C6D53] text-xs font-semibold hover:bg-[#8C6D53]/10 transition-colors"
                >
                  مشاهده مصالح و متریال
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-[#E6D5C3]/20 border border-[#8C6D53]/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg';
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#2C221E] truncate">{item.name}</h4>
                      <p className="text-xs text-[#8C6D53]">
                        {(item.price * item.quantity).toLocaleString('fa-IR')} تومان
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-lg bg-white border border-[#8C6D53]/30 text-xs font-bold flex items-center justify-center text-[#2C221E]"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold text-[#2C221E]">{item.quantity} {item.unit}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-lg bg-white border border-[#8C6D53]/30 text-xs font-bold flex items-center justify-center text-[#2C221E]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label="حذف آیتم"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer total & checkout button */}
          {!success && !isCheckingOut && cart.length > 0 && (
            <div className="p-6 bg-[#E6D5C3]/30 border-t border-[#8C6D53]/20 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#8C6D53]">مجموع کل مبلغ:</span>
                <span className="font-bold text-lg text-[#2C221E]">
                  {(totalPrice ?? 0).toLocaleString('fa-IR')} تومان
                </span>
              </div>
              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-3.5 rounded-2xl bg-[#8C6D53] text-[#E6D5C3] font-bold text-sm hover:bg-[#2C221E] transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                ادامه ثبت سفارش مصالح
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
