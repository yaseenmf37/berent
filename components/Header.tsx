"use client";

import { User, Check } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { BrentMark } from "@/components/icons";

interface HeaderProps {
  onLoginClick: () => void;
}

export default function Header({ onLoginClick }: HeaderProps) {
  const { isLoggedIn } = useCartStore();

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* لوگو */}
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-green-500 to-green-700 text-white shadow-lg shadow-green-500/30 sm:h-11 sm:w-11">
            <BrentMark className="h-6 w-6" />
          </span>
          <div className="leading-tight">
            <span className="block text-xl font-black text-green-800 sm:text-2xl">
              برنت
            </span>
            <span className="block text-[10px] font-medium text-green-600 sm:text-[11px]">
              لوازم تعویض روغن خودرو
            </span>
          </div>
        </div>

        {/* ورود / حساب کاربری */}
        <button
          onClick={onLoginClick}
          className={`relative flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-bold shadow-lg transition active:scale-95 sm:px-5 ${
            isLoggedIn
              ? "bg-white text-green-700 shadow-green-600/15 ring-1 ring-green-200 hover:bg-green-50"
              : "bg-green-600 text-white shadow-green-600/25 hover:bg-green-700"
          }`}
        >
          <User size={18} />
          <span className="hidden sm:inline">
            {isLoggedIn ? "حساب من" : "ورود"}
          </span>
          {isLoggedIn && (
            <span className="absolute -left-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-green-900 shadow">
              <Check size={13} strokeWidth={3} />
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
