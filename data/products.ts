export const products = [
  {
    id: 1,
    name: "تی‌شرت سفید",
    description: "تی‌شرت کتان خالص با کیفیت عالی",
    price: 250000,
    image: "🟤",
  },
  {
    id: 2,
    name: "کفش ورزشی",
    description: "کفش ورزشی با تکنولوژی نو",
    price: 950000,
    image: "👟",
  },
  {
    id: 3,
    name: "کاپ",
    description: "کاپ کتان با طرح برنت",
    price: 180000,
    image: "🧢",
  },
  {
    id: 4,
    name: "شلوار جین",
    description: "شلوار جین راحت و شیک",
    price: 580000,
    image: "👖",
  },
  {
    id: 5,
    name: "کفش اسپرت",
    description: "کفش راحت برای روزمره",
    price: 420000,
    image: "👞",
  },
  {
    id: 6,
    name: "لباس ورزشی",
    description: "ست ورزشی کامل",
    price: 750000,
    image: "👕",
  },
  {
    id: 7,
    name: "جوراب",
    description: "جوراب نرم و خوشحال",
    price: 85000,
    image: "🧦",
  },
  {
    id: 8,
    name: "دستکش",
    description: "دستکش زمستانی گرم",
    price: 220000,
    image: "🧤",
  },
  {
    id: 9,
    name: "شال",
    description: "شال دستباف لطیف",
    price: 350000,
    image: "🧣",
  },
  {
    id: 10,
    name: "کیف",
    description: "کیف چرم اصل",
    price: 1200000,
    image: "👜",
  },
];

export type Product = (typeof products)[0];
