import { NextRequest, NextResponse } from "next/server";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface UserInfo {
  name: string;
  phone: string;
  address: string;
}

interface OrderPayload {
  items: OrderItem[];
  userInfo: UserInfo;
  total: number;
}

function formatOrderMessage(order: OrderPayload) {
  const products = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} ×${item.quantity} - ${item.price.toLocaleString("fa-IR")} تومان`
    )
    .join("\n");

  return `سفارش جدید:\nنام: ${order.userInfo.name}\nشماره: ${order.userInfo.phone}\nآدرس: ${order.userInfo.address}\n\nمحصولات:\n${products}\n\nجمع کل: ${order.total.toLocaleString("fa-IR")} تومان`;
}

export async function POST(req: NextRequest) {
  try {
    const rawApiUrl =
      process.env.RUBIKA_API_URL ||
      (process.env.RUBIKA_BOT_TOKEN
        ? `https://api.rubika.ir/bot${process.env.RUBIKA_BOT_TOKEN}`
        : undefined);
    const chatId = process.env.RUBIKA_CHAT_ID;

    if (!rawApiUrl || !chatId) {
      return NextResponse.json(
        { error: "RUBIKA_API_URL یا RUBIKA_CHAT_ID تنظیم نشده‌اند" },
        { status: 500 }
      );
    }

    const apiUrl = rawApiUrl.endsWith("/sendMessage")
      ? rawApiUrl
      : `${rawApiUrl.replace(/\/$/, "")}/sendMessage`;

    const payload = (await req.json()) as OrderPayload;

    if (!payload?.items?.length || !payload?.userInfo) {
      return NextResponse.json(
        { error: "دیتای سفارش معتبر نیست" },
        { status: 400 }
      );
    }

    const message = formatOrderMessage(payload);

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json(
        { error: "ارسال به روبیکا ناموفق بود", details: text },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "خطای سرور هنگام ارسال سفارش", details: (error as Error).message },
      { status: 500 }
    );
  }
}
