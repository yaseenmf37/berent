"use client";

import { Product } from "@/data/products";
import { Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { ProductIcon } from "@/components/icons";

interface ProductCardProps {
  product: Product;
}

// رنگ ملایم آیکون بر اساس دسته‌بندی برای ایجاد تنوع و انرژی
const tints: Record<string, string> = {
  "روغن موتور": "from-amber-50 to-amber-100 text-amber-600",
  "روغن ترمز": "from-rose-50 to-rose-100 text-rose-600",
  "خنک‌کننده": "from-sky-50 to-sky-100 text-sky-600",
  فیلتر: "from-violet-50 to-violet-100 text-violet-600",
  "روغن دنده": "from-emerald-50 to-emerald-100 text-emerald-600",
  نگهداری: "from-teal-50 to-teal-100 text-teal-600",
};

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCartStore();

  const cartItem = items.find((item) => item.id === product.id);
  const currentQuantity = cartItem?.quantity || 0;
  const tint = tints[product.category] ?? "from-green-50 to-green-100 text-green-600";

  const handleIncrease = () => {
    if (currentQuantity === 0) {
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
    if (currentQuantity > 0) updateQuantity(product.id, currentQuantity - 1);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-green-700/10">
      {/* آیکون محصول */}
      <div
        className={`relative flex h-28 items-center justify-center bg-linear-to-br sm:h-32 ${tint}`}
      >
        <span className="absolute right-2.5 top-2.5 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-green-700 shadow-sm backdrop-blur">
          {product.category}
        </span>
        <ProductIcon
          name={product.image}
          className="h-14 w-14 transition duration-300 group-hover:scale-110 sm:h-16 sm:w-16"
          strokeWidth={1.4}
        />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 text-right text-[13px] font-bold leading-relaxed text-green-950 sm:text-sm">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-right text-[11px] leading-relaxed text-green-700/55">
          {product.description}
        </p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <span className="text-[10px] text-green-700/50">{product.unit}</span>
          <span className="text-right">
            <span className="text-base font-black text-green-700 sm:text-lg">
              {product.price.toLocaleString("fa-IR")}
            </span>
            <span className="mr-1 text-[10px] text-green-700/50">تومان</span>
          </span>
        </div>

        <div className="mt-3">
          {currentQuantity === 0 ? (
            <button
              onClick={handleIncrease}
              className="w-full rounded-xl bg-green-600 py-2.5 text-sm font-bold text-white shadow-md shadow-green-600/20 transition hover:bg-green-700 active:scale-[0.97]"
            >
              افزودن به سبد
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-xl bg-green-50 p-1">
              <button
                onClick={handleIncrease}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white transition hover:bg-green-700 active:scale-95"
              >
                <Plus size={16} />
              </button>
              <span className="w-8 text-center text-lg font-black text-green-700">
                {currentQuantity.toLocaleString("fa-IR")}
              </span>
              <button
                onClick={handleDecrease}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-green-300 bg-white text-green-600 transition hover:bg-green-50 active:scale-95"
              >
                <Minus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
