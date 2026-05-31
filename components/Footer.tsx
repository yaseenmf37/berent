"use client";

import { Phone, MapPin, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white p-6 mt-8">
      <div className="space-y-4 text-sm">
        {/* آدرس */}
        <div className="flex items-start gap-3">
          <MapPin size={20} className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-green-300 mb-1">آدرس فروشگاه</p>
            <p>تهران - خیابان انقلاب</p>
            <p>طبقه 2، واحد 5</p>
          </div>
        </div>

        {/* شماره */}
        <div className="flex items-center gap-3">
          <Phone size={20} className="flex-shrink-0" />
          <div>
            <p className="font-bold text-green-300 mb-1">تماس</p>
            <a href="tel:09120000000" className="hover:text-green-300 transition">
              ۰۹۱۲ ۱۲۳۴ ۵۶۷
            </a>
          </div>
        </div>

        {/* ایمیل */}
        <div className="flex items-center gap-3">
          <Mail size={20} className="flex-shrink-0" />
          <div>
            <p className="font-bold text-green-300 mb-1">ایمیل</p>
            <a href="mailto:info@brent.ir" className="hover:text-green-300 transition">
              info@brent.ir
            </a>
          </div>
        </div>

        {/* ساعت کاری */}
        <div className="flex items-center gap-3">
          <Clock size={20} className="flex-shrink-0" />
          <div>
            <p className="font-bold text-green-300 mb-1">ساعت کاری</p>
            <p>هر روز ۹ تا ۲۱</p>
          </div>
        </div>

        {/* توضیح */}
        <div className="pt-4 border-t border-green-800 text-xs text-green-200">
          <p className="mb-2">
            💚 برنت - محصولات طبیعی و گیاهی با کیفیت بالا
          </p>
          <p>
            تمام حقوق مادی و معنوی برای برنت محفوظ است © 2024
          </p>
        </div>

        {/* شبکه‌های اجتماعی */}
        <div className="flex gap-3 justify-center pt-2">
          <a href="#" className="p-2 bg-green-800 hover:bg-green-700 rounded-lg transition">
            📷
          </a>
          <a href="#" className="p-2 bg-green-800 hover:bg-green-700 rounded-lg transition">
            ✈️
          </a>
        </div>
      </div>
    </footer>
  );
}
