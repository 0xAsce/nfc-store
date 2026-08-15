 "use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "ar";
type Theme = "light" | "dark";

const translations = {
  en: {
    store:"nfc Store", cashOnDelivery:"Cash on delivery",
    deliveryLocation: "Where should we deliver your order?",
    homeDelivery: "Home delivery",
    nearestDesk: "Nearest delivery desk",
    title:"Your nfc card, delivered.",
    description:"Order your nfc card online. Fill in your delivery details and pay when your order arrives.",
    buyNow:"Buy now", completeOrder:"Complete your order", deliveryInfo:"Delivery information",
    fullName:"Full name", phone:"Phone number", email:"Email (optional)",
    wilaya:"Wilaya", city:"City / Commune", address:"Delivery address", quantity:"Quantity",
    payment:"Cash on Delivery", paymentDescription:"You pay the courier when your order arrives.",
    orderSummary:"Order summary", delivery:"Delivery", total:"Total",
    placeOrder:"Place order", placingOrder:"Placing order...", selectWilaya:"Select your Wilaya",
    orderReceived:"Order received!", thankYou:"Thank you. We will contact you to confirm your order before delivery.",
    backToStore:"Back to store", order:"Order", card:"nfc Card", cardPrice:"Card price",
    required:"Required fields are marked with *", invalidOrder:"Unable to place order. Please try again."
  },
  ar: {
    store:"متجر nfc", cashOnDelivery:"الدفع عند الاستلام",
    title:"بطاقة nfc الخاصة بك، أينما كنت.",
    deliveryLocation: "أين تريد استلام طلبك؟",
    homeDelivery: "التوصيل إلى المنزل",
    nearestDesk: "أقرب مكتب توصيل",
    description:"اطلب بطاقة nfc عبر الإنترنت. أدخل معلومات التوصيل وادفع عند وصول طلبك.",
    buyNow:"اشترِ الآن", completeOrder:"إتمام الطلب", deliveryInfo:"معلومات التوصيل",
    fullName:"الاسم الكامل", phone:"رقم الهاتف", email:"البريد الإلكتروني (اختياري)",
    wilaya:"الولاية", city:"المدينة / البلدية", address:"عنوان التوصيل", quantity:"الكمية",
    payment:"الدفع عند الاستلام", paymentDescription:"ستدفع للمندوب عند وصول طلبك.",
    orderSummary:"ملخص الطلب", delivery:"التوصيل", total:"المجموع",
    placeOrder:"تأكيد الطلب", placingOrder:"جاري إرسال الطلب...", selectWilaya:"اختر الولاية",
    orderReceived:"تم استلام طلبك!", thankYou:"شكراً لك. سنتصل بك لتأكيد طلبك قبل التوصيل.",
    backToStore:"العودة إلى المتجر", order:"الطلب", card:"بطاقة nfc", cardPrice:"سعر البطاقة",
    required:"الحقول المطلوبة تحمل علامة *", invalidOrder:"تعذر إرسال الطلب. حاول مرة أخرى."
  }
};

type Key = keyof typeof translations.en;
type ContextType = {
  language:Language; theme:Theme; setLanguage:(v:Language)=>void; setTheme:(v:Theme)=>void; t:(k:Key)=>string;
};
const Context = createContext<ContextType | null>(null);

export function Providers({children}:{children:React.ReactNode}) {
  const [language,setLanguageState]=useState<Language>("ar");
  const [theme,setThemeState]=useState<Theme>("light");

  useEffect(()=>{
    const l=localStorage.getItem("language"); const t=localStorage.getItem("theme");
    if(l==="en"||l==="ar") setLanguageState(l);
    if(t==="light"||t==="dark") setThemeState(t);
  },[]);

  useEffect(()=>{
    document.documentElement.lang=language;
    document.documentElement.dir=language==="ar"?"rtl":"ltr";
    document.documentElement.dataset.theme=theme;
    localStorage.setItem("language",language);
    localStorage.setItem("theme",theme);
  },[language,theme]);

  return <Context.Provider value={{
    language,theme,setLanguage:setLanguageState,setTheme:setThemeState,
    t:(key)=>translations[language][key]
  }}>{children}</Context.Provider>;
}
export function useApp() {
  const c=useContext(Context);
  if(!c) throw new Error("useApp must be used inside Providers");
  return c;
}