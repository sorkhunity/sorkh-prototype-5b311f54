import React, { useState } from 'react';
import { Material } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle } from 'lucide-react';

interface CartItem {
  material: Material;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (materialId: string, qty: number) => void;
  onRemoveItem: (materialId: string) => void;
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

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.material.price * item.quantity, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClearCart();
        onClose();
      }, 2500);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-md h-full bg-[#E6D5C3] shadow-2xl flex flex-col border-s border-[#8C6D53]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#8C6D53]/20 flex items-center justify-between bg-white/40">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8C6D53]" />
            <h2 className="font-bold text-lg" style={{ color: '#2C221E' }}>سبد متریال و نمونه‌ها</h2>
            <span className="bg-[#8C6D53] text-[#E6D5C3] text-xs px-2 py-0.5 rounded-full font-bold">
              {cart.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#8C6D53]/20 text-[#2C221E] transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <div className="w-16 h-16 rounded-full bg-green-700/20 text-green-800 flex items-center justify-center">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold" style={{ color: '#2C221E' }}>سفارش شما با موفقیت ثبت شد</h3>
              <p className="text-sm text-[#2C221E]/80 max-w-xs">
                کارشناسان طراحی آرامش‌بخش به زودی جهت ارسال نمونه‌ها و هماهنگی با شما تماس خواهند گرفت.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <div className="w-16 h-16 rounded-full bg-[#8C6D53]/10 text-[#8C6D53] flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold" style={{ color: '#2C221E' }}>سبد شما خالی است</h3>
              <p className="text-sm text-[#2C221E]/70 max-w-xs">
                از بخش مصالح و متریال‌ها، نمونه‌های مورد علاقه خود را برای مشاوره یا سفارش اضافه کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.material.id}
                  className="bg-white p-3 rounded-2xl shadow-sm border border-[#8C6D53]/20 flex items-center gap-3"
                >
                  <img
                    src={item.material.image}
                    alt={item.material.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate" style={{ color: '#2C221E' }}>
                      {item.material.name}
                    </h4>
                    <span className="text-xs text-[#8C6D53] block">
                      {(item.material.price ?? 0).toLocaleString('fa-IR')} تومان / {item.material.unit}
                    </span>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-[#8C6D53]/30 rounded-lg overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.material.id, item.quantity - 1)}
                          className="px-2 py-0.5 bg-[#E6D5C3]/50 hover:bg-[#E6D5C3] text-[#2C221E] font-bold text-sm"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-semibold text-[#2C221E]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.material.id, item.quantity + 1)}
                          className="px-2 py-0.5 bg-[#E6D5C3]/50 hover:bg-[#E6D5C3] text-[#2C221E] font-bold text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.material.id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !success && (
          <div className="p-5 border-t border-[#8C6D53]/20 bg-white/40 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#2C221E]/80">مجموع تخمینی:</span>
              <span className="font-bold text-lg" style={{ color: '#2C221E' }}>
                {(totalPrice ?? 0).toLocaleString('fa-IR')} تومان
              </span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-[#8C6D53] text-[#E6D5C3] hover:bg-[#8C6D53]/90 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isCheckingOut ? (
                <div className="w-5 h-5 border-2 border-[#E6D5C3] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>ثبت سفارش و درخواست نمونه</span>
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
