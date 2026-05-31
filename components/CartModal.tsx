"use client";

import { useCartStore, UserInfo } from "@/store/cart";
import { X, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { items, clearCart, setUserInfo, getUserInfo, getTotal } =
    useCartStore();

  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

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

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendOrderToRubika = async (userInfo: UserInfo) => {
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

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      alert("لطفا تمام فیلدها را پر کنید");
      return;
    }

    const userInfo = formData as UserInfo;
    setUserInfo(userInfo);
    await sendOrderToRubika(userInfo);

    setShowForm(false);
    setShowSuccess(true);

    setTimeout(() => {
      clearCart();
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-end z-50">
      <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">

        {/* header */}
        <div className="sticky top-0 bg-green-900 text-white p-4 flex justify-between">
          <h2>🛒 سبد خرید</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="p-4">

          {/* empty */}
          {items.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              سبد خرید خالی است
            </p>
          )}

          {/* items */}
          {items.length > 0 && !showForm && !showSuccess && (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <p>{item.name}</p>
                    <p>×{item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 font-bold">
                {getTotal().toLocaleString("fa-IR")} تومان
              </div>

              {/* فقط دکمه واقعی checkout */}
              <button
                onClick={async () => {
                  const stored = getUserInfo();

                  if (stored) {
                    await sendOrderToRubika(stored);
                    setShowSuccess(true);

                    setTimeout(() => {
                      clearCart();
                      setShowSuccess(false);
                      onClose();
                    }, 2000);
                  } else {
                    setShowForm(true);
                  }
                }}
                className="w-full mt-4 bg-green-700 text-white py-4 rounded-xl font-bold"
              >
                ✅ نهایی کردن سفارش
              </button>
            </>
          )}

          {/* form */}
          {showForm && (
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="نام"
                className="w-full p-3 border rounded-lg"
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="شماره"
                className="w-full p-3 border rounded-lg"
              />

              <input
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="آدرس"
                className="w-full p-3 border rounded-lg"
              />

              <button className="w-full bg-green-700 text-white py-3 rounded-lg">
                ثبت سفارش
              </button>
            </form>
          )}

          {/* success */}
          {showSuccess && (
            <div className="text-center py-10">
              <Check className="mx-auto text-green-600" size={60} />
              <p className="text-green-700 font-bold mt-3">
                سفارش ثبت شد ✔️
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}