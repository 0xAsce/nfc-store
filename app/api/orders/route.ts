import { NextResponse } from "next/server";
import { CARD_PRICE,ORIGINAL_CARD_PRICE, getDeliveryFee } from "@/lib/delivery";

export const runtime = "nodejs";

type Input = {
  name?: string;
  phone?: string;
  email?: string;
  wilaya?: string;
  city?: string;
  deliveryMethod?: string;
  quantity?: number;
  paymentMethod?: string;
};

function clean(value: unknown, max = 300) {
  return typeof value === "string"
    ? value.trim().slice(0, max)
    : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Input;

    const name = clean(body.name, 100);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 120);
    const wilaya = clean(body.wilaya, 80);
    const city = clean(body.city, 100);
    const deliveryMethod = clean(body.deliveryMethod, 30);
    const quantity = Number(body.quantity);

    // Required fields
    if (
      !name ||
      !phone ||
      !wilaya ||
      !city ||
      !deliveryMethod
    ) {
      return NextResponse.json(
        {
          error: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate delivery method
    if (
      deliveryMethod !== "Home" &&
      deliveryMethod !== "Desk"
    ) {
      return NextResponse.json(
        {
          error: "Invalid delivery method.",
        },
        { status: 400 }
      );
    }

    // Validate quantity
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 20
    ) {
      return NextResponse.json(
        {
          error: "Invalid quantity.",
        },
        { status: 400 }
      );
    }

    // Get delivery fee
    const deliveryFee = getDeliveryFee(wilaya);

    if (deliveryFee === undefined || deliveryFee === null) {
      return NextResponse.json(
        {
          error: "Invalid Wilaya.",
        },
        { status: 400 }
      );
    }

    // Payment method
    if (body.paymentMethod !== "Cash on Delivery") {
      return NextResponse.json(
        {
          error: "Invalid payment method.",
        },
        { status: 400 }
      );
    }

    // Calculate total
    const delivery = wilaya ? getDeliveryFee(wilaya) || 0 : 0;
    const originalSubtotal = ORIGINAL_CARD_PRICE * quantity;
    const subtotal = CARD_PRICE * quantity;
    const savings = originalSubtotal - subtotal;
    const total = subtotal + delivery;

    // Generate order ID
    const orderId = `nfc-${crypto
      .randomUUID()
      .slice(0, 8)
      .toUpperCase()}`;

    // Google Sheets webhook
    const webhook =
      process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!webhook) {
      console.error(
        "GOOGLE_SHEETS_WEBHOOK_URL is missing"
      );

      return NextResponse.json(
        {
          error:
            "Order system is not configured yet.",
        },
        { status: 500 }
      );
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        name,
        phone,
        email,
        wilaya,
        city,
        deliveryMethod,
        quantity,
        cardPrice: CARD_PRICE,
        deliveryFee,
        total,
        paymentMethod: "Cash on Delivery",
        status: "Pending",
        createdAt: new Date().toISOString(),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        "Google Sheets error:",
        response.status,
        await response.text()
      );

      return NextResponse.json(
        {
          error:
            "Could not save your order. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      orderId,
      total,
    });
  } catch (error) {
    console.error("ORDER API ERROR:", error);

    return NextResponse.json(
      {
        error: "Invalid request.",
      },
      { status: 400 }
    );
  }
}