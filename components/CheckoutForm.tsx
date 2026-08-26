"use client";

import { FormEvent, useState } from "react";
import {
  CARD_PRICE,
  ORIGINAL_CARD_PRICE,
  DeliveryMethod,
  formatDA,
  getDeliveryFeeForType,
  wilayas,
} from "@/lib/delivery";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/Providers";

export default function CheckoutForm() {
  const router = useRouter();
  const { t } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [wilaya, setWilaya] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("Home");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Delivery fee based on wilaya + selected delivery type
  const delivery = wilaya ? getDeliveryFeeForType(wilaya, deliveryMethod) : 0;

  // Per-type fee preview shown on the buttons (only when a wilaya is selected)
  const homeFeePreview = wilaya ? getDeliveryFeeForType(wilaya, "Home") : null;
  const deskFeePreview = wilaya ? getDeliveryFeeForType(wilaya, "Desk") : null;

  // Prices
  const originalSubtotal = ORIGINAL_CARD_PRICE * quantity;
  const subtotal = CARD_PRICE * quantity;
  const savings = originalSubtotal - subtotal;
  const total = subtotal + delivery;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);

    const data = {
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim(),
      wilaya,
      city: String(form.get("city") || "").trim(),
      deliveryMethod,
      quantity,
      paymentMethod: "Cash on Delivery",
    };

    try {
      const r = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await r.json();

      if (!r.ok) {
        throw new Error(
          result.error || t("invalidOrder")
        );
      }

      router.push(
        `/success?order=${encodeURIComponent(
          result.orderId
        )}&total=${encodeURIComponent(result.total)}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t("invalidOrder")
      );

      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="checkout-grid">
       <aside
        className="card summary"
        style={{ padding: 25 }}
      >
        <h2 style={{ marginTop: 0 }}>
          {t("orderSummary")}
        </h2>

        {/* CARD + PROMOTION */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px 0",
          }}
        >
          <span>
            {t("card")} × {quantity}
          </span>

          <div
            style={{ textAlign: "right" }}
          >
            {/* ORIGINAL PRICE */}
            <div
              style={{
                textDecoration:
                  "line-through",
                opacity: 0.55,
                fontSize: 14,
              }}
            >
              {formatDA(originalSubtotal)}
            </div>

            {/* PROMOTIONAL PRICE */}
            <strong>
              {formatDA(subtotal)}
            </strong>

            {/* SAVINGS */}
            <div
              style={{
                fontSize: 12,
                marginTop: 3,
              }}
            >
              🏷️ عرض ترويجي — وفّر{" "}
              {formatDA(savings)}
            </div>
          </div>
        </div>

        {/* DELIVERY */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span>
            {t("delivery")}{" "}
            <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}>
              ({deliveryMethod === "Home" ? t("homeDelivery") : t("nearestDesk")})
            </span>
          </span>

          <strong>
            {wilaya ? formatDA(delivery) : "—"}
          </strong>
        </div>

        {/* TOTAL */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 18,
            fontSize: 20,
          }}
        >
          <strong>
            {t("total")}
          </strong>

          <strong>
            {formatDA(total)}
          </strong>
        </div>
      </aside>
      {/* LEFT SIDE */}
      <div className="card form-main" style={{ padding: 25 }}>
        <h2 style={{ marginTop: 0 }}>
          {t("deliveryInfo")}
        </h2>

        {/* NAME + PHONE */}
        <div className="form-two">
          <div>
            <label className="label">
              {t("fullName")} *
            </label>

            <input
              className="field"
              name="name"
              required
              placeholder={t("fullName")}
            />
          </div>

          <div>
            <label className="label">
              {t("phone")} *
            </label>

            <input
              className="field"
              name="phone"
              required
              inputMode="tel"
              placeholder="05 / 06 / 07..."
            />
          </div>
        </div>

        {/* EMAIL */}
        <div style={{ marginTop: 16 }}>
          <label className="label">
            {t("email")}
          </label>

          <input
            className="field"
            name="email"
            type="email"
            placeholder="you@example.com"
          />
        </div>

        {/* WILAYA */}
        <div style={{ marginTop: 16 }}>
          <label className="label">
            {t("wilaya")} *
          </label>

          <select
            className="field"
            value={wilaya}
            onChange={(e) =>
              setWilaya(e.target.value)
            }
            required
          >
            <option value="">
              {t("selectWilaya")}
            </option>

            {wilayas.map((w) => (
              <option
                key={w.name}
                value={w.name}
              >
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* DELIVERY METHOD */}
        <div style={{ marginTop: 20 }}>
          <label className="label">
            {t("deliveryLocation")} *
          </label>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 8,
            }}
          >
            {/* HOME */}
            <button
              type="button"
              className="btn"
              onClick={() =>
                setDeliveryMethod("Home")
              }
              style={{
                flex: 1,
                flexDirection: "column",
                gap: 4,
                padding: "12px 16px",
                minHeight: 64,
                border:
                  "2px solid " + (deliveryMethod === "Home"
                    ? "var(--primary)"
                    : "var(--border)"),
                background:
                  deliveryMethod === "Home"
                    ? "var(--primary)"
                    : "transparent",
                color:
                  deliveryMethod === "Home"
                    ? "white"
                    : "inherit",
              }}
            >
              <span>🏠 {t("homeDelivery")}</span>
              <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.85 }}>
                {homeFeePreview !== null
                  ? formatDA(homeFeePreview)
                  : "—"}
              </span>
            </button>

            {/* DESK */}
            <button
              type="button"
              className="btn"
              onClick={() =>
                setDeliveryMethod("Desk")
              }
              style={{
                flex: 1,
                flexDirection: "column",
                gap: 4,
                padding: "12px 16px",
                minHeight: 64,
                border:
                  "2px solid " + (deliveryMethod === "Desk"
                    ? "var(--primary)"
                    : "var(--border)"),
                background:
                  deliveryMethod === "Desk"
                    ? "var(--primary)"
                    : "transparent",
                color:
                  deliveryMethod === "Desk"
                    ? "white"
                    : "inherit",
              }}
            >
              <span>🏢 {t("nearestDesk")}</span>
              <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.85 }}>
                {deskFeePreview !== null
                  ? formatDA(deskFeePreview)
                  : "—"}
              </span>
            </button>
          </div>
        </div>

        {/* CITY */}
        <div
          className="form-city"
          style={{ marginTop: 16 }}
        >
          <div>
            <label className="label">
              {t("city")} *
            </label>

            <input
              className="field"
              name="city"
              required
              placeholder={t("city")}
            />
          </div>
        </div>

        {/* QUANTITY */}
        <div style={{ marginTop: 24 }}>
          <label className="label">
            {t("quantity")}
          </label>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              type="button"
              className="btn"
              style={{
                border:
                  "1px solid var(--border)",
                background: "transparent",
              }}
              onClick={() =>
                setQuantity(
                  Math.max(1, quantity - 1)
                )
              }
            >
              −
            </button>

            <strong
              style={{
                minWidth: 25,
                textAlign: "center",
              }}
            >
              {quantity}
            </strong>

            <button
              type="button"
              className="btn"
              style={{
                border:
                  "1px solid var(--border)",
                background: "transparent",
              }}
              onClick={() =>
                setQuantity(
                  Math.min(20, quantity + 1)
                )
              }
            >
              +
            </button>
          </div>
        </div>

        {/* PAYMENT */}
        <div
          style={{
            marginTop: 25,
            padding: 15,
            background:
              "rgba(107,114,128,.08)",
            borderRadius: 12,
          }}
        >
          <strong>
            {t("payment")}
          </strong>

          <p
            className="muted"
            style={{
              margin: "6px 0 0",
              fontSize: 14,
            }}
          >
            {t("paymentDescription")}
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div
            style={{
              marginTop: 18,
              padding: 13,
              borderRadius: 10,
              background: "#fef2f2",
              color: "#b91c1c",
            }}
          >
            {error}
          </div>
        )}

        {/* SUBMIT */}
        <button
          className="btn btn-primary"
          disabled={loading}
          style={{
            width: "100%",
            marginTop: 22,
          }}
        >
          {loading
            ? t("placingOrder")
            : `${t("placeOrder")} — ${formatDA(total)}`}
        </button>
      </div>

      {/* RIGHT SIDE - ORDER SUMMARY */}
     
    </form>
  );
}
