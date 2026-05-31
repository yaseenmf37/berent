"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cart";

export default function Home() {
  const { getUserInfo, items, clearCart, setUserInfo, getTotal } = useCartStore();

  const [showSuccess, setShowSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const stored = getUserInfo();
    if (stored) {
      setFormData(stored);
    }
  }, [getUserInfo]);

  const sendOrderToRubika = async (userInfo: typeof formData) => {
    console.log("ارسال سفارش به روبیکا:", { userInfo, items, total: getTotal() });
    try {
      const response = await fetch("/api/send-rubika", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items,
          userInfo,
          total: getTotal(),
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("خطای ارسال به روبیکا:", text);
      }
    } catch (error) {
      console.error("خطا در ارسال سفارش به روبیکا:", error);
    }
  };

  // 🟢 فقط یک handleCheckout (اصلاح شده)
  const handleCheckout = async () => {
    if (items.length === 0) return;

    const stored = getUserInfo();

    // اگر اطلاعات کاربر وجود دارد، سفارش را ارسال کن و سپس سبد را پاک کن
    if (stored) {
      await sendOrderToRubika(stored);
      clearCart();
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      return;
    }

    // اگر اطلاعات نیست → فرم باز شود
    setShowForm(true);
  };

  // 🟡 ثبت فرم
  const handleSubmitForm = async () => {
    if (!formData.name || !formData.phone || !formData.address) return;

    setUserInfo(formData);
    await sendOrderToRubika(formData);

    clearCart();
    setShowForm(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header onCartClick={() => {}} />

      <main className="flex-1 p-3 pb-20">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* دکمه نهایی */}
        <button
          onClick={handleCheckout}
          disabled={items.length === 0}
          className="w-full mt-6 bg-green-700 text-white py-4 rounded-xl font-bold disabled:opacity-50"
        >
          🛒 نهایی کردن سبد خرید
        </button>
      </main>

      <Footer />

      {/* 🟡 فرم */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-end z-50">
          <div className="bg-white w-full rounded-t-3xl p-4 space-y-3">

            <h2 className="font-bold text-center">
              اطلاعات ارسال
            </h2>

            <input
              placeholder="نام"
              className="w-full p-3 border rounded"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              placeholder="شماره موبایل"
              className="w-full p-3 border rounded"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />

            <input
              placeholder="آدرس"
              className="w-full p-3 border rounded"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
            />

            <button
              onClick={handleSubmitForm}
              className="w-full bg-green-700 text-white py-3 rounded font-bold"
            >
              ثبت سفارش
            </button>

          </div>
        </div>
      )}

      {/* 🟢 مودال موفقیت */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl text-center">
            <div className="text-5xl mb-3">✅</div>
            <p className="font-bold text-green-700">سفارش ثبت شد</p>
          </div>
        </div>
      )}
    </div>
  );
}
