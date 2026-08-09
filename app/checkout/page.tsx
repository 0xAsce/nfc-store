 "use client";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import SettingsButtons from "@/components/SettingsButtons";
import { useApp } from "@/app/Providers";

export default function CheckoutPage(){
 const {t}=useApp();
 return <main>
  <header className="site-header"><div className="container header-inner">
   <Link href="/" style={{color:"var(--foreground)",textDecoration:"none",fontWeight:800}}>← {t("store")}</Link>
   <SettingsButtons/>
  </div></header>
  <section className="container" style={{padding:"45px 0 80px"}}>
   <h1 style={{fontSize:36,margin:"0 0 8px"}}>{t("completeOrder")}</h1>
   <p className="muted" style={{marginBottom:30}}>{t("cashOnDelivery")}</p>
   <CheckoutForm/>
  </section>
 </main>;
}