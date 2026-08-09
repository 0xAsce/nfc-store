"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/app/Providers";
import SettingsButtons from "@/components/SettingsButtons";

function SuccessContent() {
  const params = useSearchParams();
  const { t } = useApp();
  const order = params.get("order");
  const total = params.get("total");

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <strong>{t("store")}</strong>
          <SettingsButtons />
        </div>
      </header>
      <section className="container" style={{ minHeight: "calc(100vh - 68px)", display: "grid", placeItems: "center", padding: "40px 0" }}>
        <div className="card" style={{ width: "min(100%,560px)", padding: 40, textAlign: "center" }}>
          <div style={{ width: 64, height: 64, margin: "0 auto 20px", borderRadius: "50%", background: "#ecfdf5", color: "#047857", display: "grid", placeItems: "center", fontSize: 30 }}>✓</div>
          <h1 style={{ fontSize: 36, margin: "0 0 10px" }}>{t("orderReceived")}</h1>
          <p className="muted" style={{ lineHeight: 1.7 }}>{t("thankYou")}</p>
          <div style={{ background: "rgba(107,114,128,.08)", borderRadius: 14, padding: 18, margin: "25px 0", textAlign: "start" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: 7 }}><span className="muted">{t("order")}</span><strong>{order || "—"}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: 7 }}><span className="muted">{t("total")}</span><strong>{total ? `${Number(total).toLocaleString("fr-DZ")} DA` : "—"}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: 7 }}><span className="muted">{t("payment")}</span><strong>{t("cashOnDelivery")}</strong></div>
          </div>
          <Link href="/" className="btn btn-primary" style={{ textDecoration: "none", width: "100%" }}>{t("backToStore")}</Link>
        </div>
      </section>
    </main>
  );
}

export default function SuccessPage() {
  return <Suspense fallback={null}><SuccessContent /></Suspense>;
}
