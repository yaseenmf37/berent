"use client";

import { useCartStore, UserInfo } from "@/store/cart";
import { X, Check, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { ProductIcon } from "@/components/icons";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const {
    items,
    clearCart,
    setUserInfo,
    getUserInfo,
    getTotal,
    updateQuantity,
    removeFromCart,
  } = useCartStore();

  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [sending, setSending] = useState(false);

  const [formData, setFormData] = useState<UserInfo>({
    name: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const stored = getUserInfo();
    if (stored) setFormData(stored);
  }, [getUserInfo]);

  if (!isOpen) return null;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendOrderToRubika = async (userInfo: UserInfo) => {
    try {
      const response = await fetch("/api/send-rubika", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, userInfo, total: getTotal() }),
      });
      if (!response.ok) console.error("خطای ارسال:", await response.text());
    } catch (error) {
      console.error("خطا در ارسال سفارش:", error);
    }
  };

  const finishOrder = async (userInfo: UserInfo) => {
    setSending(true);
    await sendOrderToRubika(userInfo);
    setSending(false);
    setShowForm(false);
    setShowSuccess(true);
    setTimeout(() => {
      clearCart();
      setShowSuccess(false);
      onClose();
    }, 2400);
  };

  const handleCheckout = async () => {
    const stored = getUserInfo();
    if (stored) await finishOrder(stored);
    else setShowForm(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("لطفاً همه فیلدها را پر کنید");
      return;
    }
    setUserInfo(formData);
    await finishOrder(formData);
  };

  const inputCls =
    "w-full rounded-xl border border-green-200 bg-green-50/50 p-3 text-sm text-green-950 placeholder:text-green-500/60 outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-green-950/50 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white sm:max-w-md sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر */}
        <div className="flex items-center justify-between bg-linear-to-l from-green-600 to-green-700 px-5 py-4 text-white">
          <div className="flex items-center gap-2 font-bold">
            <ShoppingBag size={18} />
            سبد خرید شما
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 transition hover:bg-white/15"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {/* خالی */}
          {items.length === 0 && !showSuccess && (
            <div className="py-16 text-center">
              <ShoppingBag size={44} className="mx-auto mb-4 text-green-200" />
              <p className="text-green-700/60">سبد خرید شما خالی است</p>
            </div>
          )}

          {/* موفقیت */}
          {showSuccess && (
            <div className="py-16 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <Check className="text-green-600" size={44} />
              </div>
              <p className="text-2xl font-black text-green-800">
                سفارش شما ثبت شد
              </p>
              <p className="mt-2 text-sm text-green-700/60">
                به‌زودی برای هماهنگی با شما تماس می‌گیریم
              </p>
            </div>
          )}

          {/* لیست آیتم‌ها */}
          {items.length > 0 && !showForm && !showSuccess && (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50/40 p-3"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-green-600 shadow-sm">
                    <ProductIcon name={item.image} className="h-7 w-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-green-950">
                      {item.name}
                    </p>
                    <p className="text-xs font-semibold text-green-600">
                      {item.price.toLocaleString("fa-IR")} تومان
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-600 text-white active:scale-95"
                    >
                      <Plus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-black text-green-800">
                      {item.quantity.toLocaleString("fa-IR")}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-green-300 text-green-600 active:scale-95"
                    >
                      <Minus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 text-green-300 transition hover:text-rose-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* فرم */}
          {showForm && (
            <form onSubmit={handleSubmitForm} className="space-y-3">
              <h3 className="text-center text-xl font-black text-green-800">
                اطلاعات ارسال
              </h3>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="نام و نام خانوادگی"
                className={inputCls}
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                inputMode="tel"
                placeholder="شماره موبایل"
                className={inputCls}
                type="number"
              />
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="آدرس کامل"
                rows={3}
                className={`${inputCls} resize-none`}
              />
            </form>
          )}
        </div>

        {/* فوتر چسبان */}
        {!showSuccess && items.length > 0 && (
          <div className="border-t border-green-100 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-green-700/60">جمع کل</span>
              <span>
                <span className="text-xl font-black text-green-700">
                  {getTotal().toLocaleString("fa-IR")}
                </span>
                <span className="mr-1 text-sm text-green-700/60">تومان</span>
              </span>
            </div>
            <button
              onClick={showForm ? handleSubmitForm : handleCheckout}
              disabled={sending}
              className="w-full rounded-xl bg-green-600 py-3.5 font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-green-700 active:scale-[0.99] disabled:opacity-60"
            >
              {sending
                ? "در حال ثبت..."
                : showForm
                  ? "ثبت نهایی سفارش"
                  : "ادامه و تکمیل سفارش"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
