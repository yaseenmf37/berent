export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string; // کلید آیکون SVG
  category: string;
  unit: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "روغن موتور سینتتیک ۵W-۳۰",
    description: "روغن تمام‌سنتتیک مخصوص موتورهای بنزینی با عملکرد بالا",
    price: 480000,
    image: "motor-oil",
    category: "روغن موتور",
    unit: "گالن ۴ لیتری",
  },
  {
    id: 2,
    name: "روغن ترمز DOT 4",
    description: "نقطه جوش بالا، سازگار با سیستم ABS",
    price: 145000,
    image: "brake-fluid",
    category: "روغن ترمز",
    unit: "قوطی ۱ لیتری",
  },
  {
    id: 3,
    name: "آب رادیات آماده مصرف",
    description: "مایع خنک‌کننده ضدزنگ و ضدرسوب، آماده مصرف",
    price: 95000,
    image: "coolant",
    category: "خنک‌کننده",
    unit: "گالن ۴ لیتری",
  },
  {
    id: 4,
    name: "ضدیخ ضدجوش غلیظ",
    description: "محافظت موتور در سرما و گرما",
    price: 130000,
    image: "antifreeze",
    category: "خنک‌کننده",
    unit: "گالن ۴ لیتری",
  },
  {
    id: 5,
    name: "فیلتر روغن",
    description: "فیلتر روغن استاندارد سازگار با اکثر خودروها",
    price: 85000,
    image: "oil-filter",
    category: "فیلتر",
    unit: "عدد",
  },
  {
    id: 6,
    name: "فیلتر هوا",
    description: "فیلتر هوای موتور با راندمان بالا",
    price: 110000,
    image: "air-filter",
    category: "فیلتر",
    unit: "عدد",
  },
  {
    id: 7,
    name: "واسکازین گیربکس",
    description: "روغن دنده و گیربکس دستی با روان‌کاری عالی",
    price: 220000,
    image: "gear-oil",
    category: "روغن دنده",
    unit: "گالن ۱ لیتری",
  },
  {
    id: 8,
    name: "مایع شیشه‌شوی",
    description: "پاک‌کننده شیشه خودرو، بدون رسوب",
    price: 55000,
    image: "washer",
    category: "نگهداری",
    unit: "گالن ۴ لیتری",
  },
  {
    id: 9,
    name: "گریس پرکاربرد",
    description: "گریس نسوز مولتی‌پرپوز برای بلبرینگ و مفاصل",
    price: 75000,
    image: "grease",
    category: "نگهداری",
    unit: "قوطی ۵۰۰ گرمی",
  },
  {
    id: 10,
    name: "روغن هیدرولیک فرمان",
    description: "روغن جک هیدرولیک و فرمان، سازگار با سیستم پاور",
    price: 160000,
    image: "hydraulic",
    category: "روغن موتور",
    unit: "قوطی ۱ لیتری",
  },
  {
    id: 11,
    name: "مکمل و افزودنی روغن موتور",
    description: "کاهش اصطکاک و افزایش عمر موتور",
    price: 90000,
    image: "additive",
    category: "نگهداری",
    unit: "قوطی ۳۰۰ میلی",
  },
  {
    id: 12,
    name: "روغن موتور نیمه‌سنتتیک ۱۰W-۴۰",
    description: "روغن نیمه‌سنتتیک اقتصادی برای خودروهای داخلی",
    price: 320000,
    image: "motor-oil",
    category: "روغن موتور",
    unit: "گالن ۴ لیتری",
  },
];

export const categories = [
  "همه",
  "روغن موتور",
  "روغن ترمز",
  "خنک‌کننده",
  "فیلتر",
  "روغن دنده",
  "نگهداری",
];
