"use client";

import { Phone, MapPin, Mail, Clock } from "lucide-react";
import {
  BrentMark,
  InstagramIcon,
  TelegramIcon,
  WhatsappIcon,
} from "@/components/icons";

export default function Footer() {
  const contacts = [
    {
      icon: MapPin,
      title: "آدرس فروشگاه",
      lines: ["تهران - خیابان انقلاب", "طبقه ۲، واحد ۵"],
    },
    { icon: Phone, title: "تماس", lines: ["۰۹۱۲ ۱۲۳۴ ۵۶۷"] },
    { icon: Mail, title: "ایمیل", lines: ["info@brent.ir"] },
    { icon: Clock, title: "ساعت کاری", lines: ["شنبه تا پنجشنبه، ۹ تا ۲۱"] },
  ];

  return (
    <footer className="bg-linear-to-br from-green-800 to-green-950 text-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
        {/* برند */}
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lime-300">
            <BrentMark className="h-7 w-7" />
          </span>
          <div>
            <p className="text-xl font-black">برنت</p>
            <p className="text-xs text-green-100/70">
              فروشگاه تخصصی لوازم تعویض روغن خودرو
            </p>
          </div>
        </div>

        {/* اطلاعات تماس */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
          {contacts.map(({ icon: Icon, title, lines }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                <Icon size={17} />
              </span>
              <div className="text-[13px]">
                <p className="mb-1 font-bold text-lime-300">{title}</p>
                {lines.map((l) => (
                  <p key={l} className="text-green-100/75">
                    {l}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* شبکه‌های اجتماعی */}
        <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[11px] text-green-100/50 sm:text-xs">
            © ۱۴۰۴ — تمام حقوق محفوظ است
          </p>
          <p className="text-[11px] text-green-100/50 sm:text-xs">
            طراحی و توسعه توسط{" "}
            <a href="https://hiradcode.ir" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4 transition hover:text-lime-300">
              هیراد کد
            </a>
          </p>
          <div className="flex gap-2.5">
            {[InstagramIcon, TelegramIcon, WhatsappIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-lime-400 hover:text-green-900"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
