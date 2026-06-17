import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "برنت | فروشگاه تخصصی لوازم تعویض روغن",
  description:
    "خرید آنلاین روغن موتور، روغن ترمز، آب رادیات، ضدیخ و فیلتر — اصل، با ضمانت و ارسال سریع",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
