 "use client";
import {FormEvent,useMemo,useState} from "react";
import {CARD_PRICE,formatDA,getDeliveryFee,wilayas} from "@/lib/delivery";
import {useRouter} from "next/navigation";
import {useApp} from "@/app/Providers";

export default function CheckoutForm(){
 const router=useRouter(); const {t}=useApp();
 const [quantity,setQuantity]=useState(1); const [wilaya,setWilaya]=useState(""); const [loading,setLoading]=useState(false); const [error,setError]=useState("");
 const delivery=useMemo(()=>getDeliveryFee(wilaya),[wilaya]); const subtotal=CARD_PRICE*quantity; const total=subtotal+delivery;
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError("");setLoading(true);const form=new FormData(e.currentTarget);
  const data={name:String(form.get("name")||"").trim(),phone:String(form.get("phone")||"").trim(),email:String(form.get("email")||"").trim(),wilaya,city:String(form.get("city")||"").trim(),address:String(form.get("address")||"").trim(),quantity,paymentMethod:"Cash on Delivery"};
  try{const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const result=await r.json();if(!r.ok)throw new Error(result.error||t("invalidOrder"));router.push(`/success?order=${encodeURIComponent(result.orderId)}&total=${encodeURIComponent(result.total)}`);}
  catch(err){setError(err instanceof Error?err.message:t("invalidOrder"));setLoading(false);}
 }
 return <form onSubmit={submit} className="checkout-grid">
  <div className="card" style={{padding:25}}>
   <h2 style={{marginTop:0}}>{t("deliveryInfo")}</h2>
   <div className="form-two">
    <div><label className="label">{t("fullName")} *</label><input className="field" name="name" required placeholder={t("fullName")}/></div>
    <div><label className="label">{t("phone")} *</label><input className="field" name="phone" required inputMode="tel" placeholder="05 / 06 / 07..." /></div>
   </div>
   <div style={{marginTop:16}}><label className="label">{t("email")}</label><input className="field" name="email" type="email" placeholder="you@example.com"/></div>
   <div style={{marginTop:16}}><label className="label">{t("wilaya")} *</label><select className="field" value={wilaya} onChange={e=>setWilaya(e.target.value)} required><option value="">{t("selectWilaya")}</option>{wilayas.map(w=><option key={w.name} value={w.name}>{w.name} — {formatDA(w.fee)}</option>)}</select></div>
   <div className="form-city" style={{marginTop:16}}>
    <div><label className="label">{t("city")} *</label><input className="field" name="city" required placeholder={t("city")}/></div>
    <div><label className="label">{t("address")} *</label><input className="field" name="address" required placeholder={t("address")}/></div>
   </div>
   <div style={{marginTop:24}}><label className="label">{t("quantity")}</label><div style={{display:"flex",alignItems:"center",gap:12}}>
    <button type="button" className="btn" style={{border:"1px solid var(--border)",background:"transparent"}} onClick={()=>setQuantity(Math.max(1,quantity-1))}>−</button>
    <strong style={{minWidth:25,textAlign:"center"}}>{quantity}</strong>
    <button type="button" className="btn" style={{border:"1px solid var(--border)",background:"transparent"}} onClick={()=>setQuantity(Math.min(20,quantity+1))}>+</button>
   </div></div>
   <div style={{marginTop:25,padding:15,background:"rgba(107,114,128,.08)",borderRadius:12}}><strong>{t("payment")}</strong><p className="muted" style={{margin:"6px 0 0",fontSize:14}}>{t("paymentDescription")}</p></div>
   {error&&<div style={{marginTop:18,padding:13,borderRadius:10,background:"#fef2f2",color:"#b91c1c"}}>{error}</div>}
   <button className="btn btn-primary" disabled={loading} style={{width:"100%",marginTop:22}}>{loading?t("placingOrder"):t("placeOrder")}</button>
  </div>
  <aside className="card summary" style={{padding:25}}>
   <h2 style={{marginTop:0}}>{t("orderSummary")}</h2>
   <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0"}}><span>{t("card")} × {quantity}</span><strong>{formatDA(subtotal)}</strong></div>
   <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0",borderBottom:"1px solid var(--border)"}}><span>{t("delivery")}</span><strong>{wilaya?formatDA(delivery):"—"}</strong></div>
   <div style={{display:"flex",justifyContent:"space-between",paddingTop:18,fontSize:20}}><strong>{t("total")}</strong><strong>{formatDA(total)}</strong></div>
  </aside>
 </form>;
}