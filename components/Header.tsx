"use client";

import { ShoppingCart, User } from "lucide-react";
import { useCartStore } from "@/store/cart";

interface HeaderProps {
  onCartClick: () => void;
  onProfileClick: () => void;
}

export default function Header({ onCartClick, onProfileClick }: HeaderProps) {
  const { items, isLoggedIn } = useCartStore();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-green-900 text-white p-3 flex items-center justify-between sticky top-0 z-40 shadow-lg">
      {/* سبد خرید */}
      <button 
        onClick={onCartClick} 
        className="relative p-2 hover:bg-green-800 rounded-lg transition"
      >
        <ShoppingCart size={24} />
        {itemCount > 0 && (
          <div className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {itemCount}
          </div>
        )}
      </button>

      {/* لوگو */}
      <div className="flex items-center gap-2">
        <span className="text-3xl font-black">برنت</span>
        <div className="text-2xl">🍃</div>
      </div>

      {/* پروفایل */}
      <button 
        onClick={onProfileClick}
        className={`p-2 rounded-lg transition ${
          isLoggedIn 
            ? "bg-green-700 hover:bg-green-600" 
            : "hover:bg-green-800"
        }`}
      >
        {isLoggedIn ? (
          <div className="flex items-center gap-1">
            <User size={20} />
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        ) : (
          <User size={24} />
        )}
      </button>
    </header>
  );
}
