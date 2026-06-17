"use client";

import { useState, useMemo, useEffect } from "react";
import { ShoppingBag, Truck, ShieldCheck, Headphones, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartModal from "@/components/CartModal";
import LoginModal from "@/components/LoginModal";
import { ProductIcon } from "@/components/icons";
import { products, categories } from "@/data/products";
import { useCartStore } from "@/store/cart";

export default function Home() {
  const { items, getTotal, getUserInfo } = useCartStore();
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeCat, setActiveCat] = useState("همه");
  const [query, setQuery] = useState("");

  // بازیابی وضعیت ورود از حافظه مرورگر
  useEffect(() => {
    getUserInfo();
  }, [getUserInfo]);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const okCat = activeCat === "همه" || p.category === activeCat;
      const okQuery =
        query.trim() === "" ||
        p.name.includes(query.trim()) ||
        p.description.includes(query.trim());
      return okCat && okQuery;
    });
  }, [activeCat, query]);

  const trust = [
    { icon: Truck, title: "ارسال سریع", sub: "سراسر کشور" },
    { icon: ShieldCheck, title: "ضمانت اصالت", sub: "کالای اورجینال" },
    { icon: Headphones, title: "پشتیبانی", sub: "هر روز هفته" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header onLoginClick={() => setLoginOpen(true)} />

      {/* هیرو */}
      <section className="relative overflow-hidden bg-linear-to-br from-green-500 via-green-600 to-green-800 text-white">
        {/* حباب‌های تزئینی */}
        <div className="animate-pulse-soft absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="animate-pulse-soft absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-green-300/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
            {/* متن */}
            <div className="text-center md:text-right">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-lime-400" />
                اصل، با ضمانت و قیمت مناسب
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
                هر چیزی برای
                <span className="text-lime-300"> تعویض روغن </span>
                خودروی شما
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-green-50/90 sm:text-base md:mx-0">
                روغن موتور، روغن ترمز، آب رادیات، ضدیخ و فیلتر — با ارسال سریع به
                سراسر کشور.
              </p>

              {/* جستجو */}
              <div className="relative mx-auto mt-6 max-w-md md:mx-0">
                <Search
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجوی محصول..."
                  className="w-full rounded-full border-0 bg-white py-3.5 pr-11 pl-4 text-sm text-green-900 shadow-xl shadow-green-900/20 outline-none placeholder:text-green-400 focus:ring-4 focus:ring-lime-300/40"
                />
              </div>
            </div>

            {/* تصویر/آیکون شاخص */}
            <div className="hidden justify-center md:flex">
              <div className="relative">
                <div className="absolute inset-0 rounded-[2.5rem] bg-white/10 blur-2xl" />
                <div className="animate-float relative flex h-56 w-56 items-center justify-center rounded-[2.5rem] border border-white/20 bg-white/10 backdrop-blur-sm">
                  <ProductIcon
                    name="motor-oil"
                    className="h-28 w-28 text-white"
                    strokeWidth={1.2}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* اعتمادسازی */}
          <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4">
            {trust.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="flex flex-col items-center gap-1 rounded-2xl bg-white/12 px-2 py-3 text-center backdrop-blur sm:flex-row sm:gap-3 sm:px-4 sm:text-right"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 sm:h-11 sm:w-11">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold sm:text-sm">{title}</p>
                  <p className="text-[10px] text-green-50/70 sm:text-[11px]">
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main
        id="products"
        className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-7 sm:px-6 sm:pt-10"
      >
        {/* فیلتر دسته‌بندی */}
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
                activeCat === cat
                  ? "bg-green-600 text-white shadow-md shadow-green-600/25"
                  : "border border-green-200 bg-white text-green-700 hover:border-green-400 hover:bg-green-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* محصولات */}
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-green-700/60">
            محصولی با این مشخصات پیدا نشد.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* نوار سبد چسبان */}
      {itemCount > 0 && !cartOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-green-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="text-sm">
              <span className="text-green-700/60">جمع کل: </span>
              <span className="text-lg font-black text-green-700">
                {getTotal().toLocaleString("fa-IR")}
              </span>
              <span className="mr-1 text-xs text-green-700/60">تومان</span>
            </div>
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/30 transition hover:bg-green-700 active:scale-95"
            >
              <ShoppingBag size={18} />
              مشاهده سبد ({itemCount.toLocaleString("fa-IR")})
            </button>
          </div>
        </div>
      )}

      <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
