 "use client";
import Link from "next/link";
import { CARD_PRICE,ORIGINAL_CARD_PRICE,formatDA } from "@/lib/delivery";
import { useApp } from "./Providers";
import SettingsButtons from "@/components/SettingsButtons";

export default function Home(){
  const {t}=useApp();
  return <main>
    <header className="site-header"><div className="container header-inner">
      <strong style={{fontSize:20}}>{t("store")}</strong>
      <div className="header-actions"><span className="muted" style={{fontSize:14}}>{t("cashOnDelivery")}</span><SettingsButtons/></div>
    </div></header>
    <section className="container hero">
      <div className="hero-grid">
        <div>
          <div style={{display:"inline-block",padding:"7px 12px",background:"#eef2ff",color:"#374151",borderRadius:999,fontSize:13,fontWeight:700,marginBottom:18}}>nfc CARD</div>
          <h1 className="hero-title">{t("title")}</h1>
          <p className="muted" style={{fontSize:18,lineHeight:1.7,maxWidth:560}}>{t("description")}</p>
          <div style={{display:"flex",alignItems:"center",gap:18,margin:"28px 0"}}>
            <div style={{ textAlign: "center" }}>
  <div
    style={{
      textDecoration: "line-through",
      opacity: 0.55,
      fontSize: 16,
    }}
  >
    {formatDA(ORIGINAL_CARD_PRICE)}
  </div>

  <div
    style={{
      fontSize: 28,
      fontWeight: 800,
    }}
  >
    {formatDA(CARD_PRICE)}
  </div>

  <div
    style={{
      marginTop: 5,
      fontSize: 13,
      fontWeight: 600,
    }}
  >
    🏷️ عرض ترويجي — وفّر{" "}
    {formatDA(ORIGINAL_CARD_PRICE - CARD_PRICE)}
  </div>
</div><span className="muted">+ {t("delivery").toLowerCase()}</span>
          </div>
          <Link href="/checkout" className="btn btn-primary" style={{textDecoration:"none",minWidth:180}}>{t("buyNow")}</Link>
        </div>
        <div className="card" style={{minHeight:420,display:"flex",alignItems:"center",justifyContent:"center",padding:35}}>
          <div style={{width:"min(100%,390px)",aspectRatio:"1.58",borderRadius:22,padding:28,color:"white",background:"linear-gradient(135deg,#111827,#374151)",boxShadow:"0 25px 60px rgba(17,24,39,.25)",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:800}}><span>nfc</span><span>CARD</span></div>
            <div><div style={{opacity:.65,fontSize:12}}>DIGITAL ACCESS CARD</div><div style={{fontSize:22,fontWeight:800,marginTop:8}}>nfc CARD</div></div>
          </div>
        </div>
      </div>
      <div className="features">
        {[
          ["01",languageText(t,"simple ordering","طلب بسيط"),languageText(t,"Enter your delivery information in less than a minute.","أدخل معلومات التوصيل في أقل من دقيقة.")],
          ["02",t("cashOnDelivery"),languageText(t,"No online payment is required.","لا تحتاج إلى الدفع عبر الإنترنت.")],
          ["03",t("delivery"),languageText(t,"Delivery cost is calculated from your Wilaya.","يتم حساب تكلفة التوصيل حسب ولايتك.")]
        ].map(([n,title,text])=><div key={n} className="card" style={{padding:22}}><div className="muted" style={{fontSize:12,fontWeight:800}}>{n}</div><h3 style={{margin:"9px 0 6px"}}>{title}</h3><p className="muted" style={{lineHeight:1.6,margin:0}}>{text}</p></div>)}
      </div>
    </section>
    <footer className="site-footer"><div className="container" style={{padding:25,textAlign:"center"}}><span className="muted" style={{fontSize:13}}>© {new Date().getFullYear()} {t("store")}</span></div></footer>
  </main>;
}
function languageText(t:(k:any)=>string,en:string,ar:string){return t("store")==="متجر nfc"?ar:en;}