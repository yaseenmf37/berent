"use client";

import { Product } from "@/data/products";
import { Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCartStore();

  const cartItem = items.find(item => item.id === product.id);
  const currentQuantity = cartItem?.quantity || 0;

  const handleIncrease = () => {
    if (currentQuantity === 0) {
      // اگر محصول اولین بار اضافه می‌شود
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      });
    } else {
      updateQuantity(product.id, currentQuantity + 1);
    }
  };

  const handleDecrease = () => {
    if (currentQuantity > 0) {
      updateQuantity(product.id, currentQuantity - 1);
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
      {/* تصویر */}
      <div className="bg-gradient-to-b from-green-700 to-green-900 p-8 text-center h-40 flex items-center justify-center">
        <div className="text-7xl">{product.image}</div>
      </div>

      {/* محتوا */}
      <div className="p-4">
        <h3 className="font-bold text-base text-right mb-1 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500 text-right mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="text-green-700 font-bold text-lg mb-4 text-right">
          {product.price.toLocaleString("fa-IR")}
        </div>

        {/* دکمه‌های - و + */}
        <div className="flex items-center justify-center gap-3 bg-green-50 rounded-full p-1">
          <button
            onClick={handleDecrease}
            className="bg-white border border-green-600 text-green-600 p-1.5 rounded-full hover:bg-green-50 transition"
          >
            <Minus size={16} />
          </button>

          <span className="font-bold w-8 text-center text-green-700">
            {currentQuantity}
          </span>

          <button
            onClick={handleIncrease}
            className="bg-green-600 text-white p-1.5 rounded-full hover:bg-green-700 transition"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
