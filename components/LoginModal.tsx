"use client";

import { useCartStore, UserInfo } from "@/store/cart";
import { X, User, LogOut, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { isLoggedIn, setUserInfo, getUserInfo, logout } = useCartStore();

  const [formData, setFormData] = useState<UserInfo>({
    name: "",
    phone: "",
    address: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const stored = getUserInfo();
      if (stored) setFormData(stored);
      setSaved(false);
    }
  }, [isOpen, getUserInfo]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("لطفاً همه فیلدها را پر کنید");
      return;
    }
    setUserInfo(formData);
    setSaved(true);
    setTimeout(onClose, 900);
  };

  const handleLogout = () => {
    logout();
    setFormData({ name: "", phone: "", address: "" });
  };

  const inputCls =
    "w-full rounded-xl border border-green-200 bg-green-50/50 p-3 text-sm text-green-950 placeholder:text-green-500/60 outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-green-950/50 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="flex w-full flex-col overflow-hidden rounded-t-3xl bg-white sm:max-w-md sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر */}
        <div className="flex items-center justify-between bg-linear-to-l from-green-600 to-green-700 px-5 py-4 text-white">
          <div className="flex items-center gap-2 font-bold">
            <User size={18} />
            {isLoggedIn ? "حساب کاربری" : "ورود / ثبت‌نام"}
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 transition hover:bg-white/15"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-5">
          {saved ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Check className="text-green-600" size={36} strokeWidth={3} />
              </div>
              <p className="text-lg font-black text-green-800">
                با موفقیت وارد شدید
              </p>
            </div>
          ) : (
            <>
              {isLoggedIn && (
                <p className="mb-4 rounded-xl bg-green-50 p-3 text-center text-sm font-semibold text-green-700">
                  خوش آمدید {formData.name} 👋
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="نام و نام خانوادگی"
                  className={inputCls}
                />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  inputMode="tel"
                  placeholder="شماره موبایل"
                  className={inputCls}
                  type="number"

                />
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="آدرس کامل"
                  rows={3}
                  className={`${inputCls} resize-none`}
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-green-600 py-3.5 font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-green-700 active:scale-[0.99]"
                >
                  {isLoggedIn ? "ذخیره تغییرات" : "ورود به حساب"}
                </button>
              </form>

              {isLoggedIn && (
                <button
                  onClick={handleLogout}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-green-200 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
                >
                  <LogOut size={16} />
                  خروج از حساب
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
