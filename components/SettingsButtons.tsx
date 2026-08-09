 "use client";
import { useApp } from "@/app/Providers";

export default function SettingsButtons() {
  const {language,theme,setLanguage,setTheme}=useApp();
  return (
    <div className="header-actions">
      <button className="settings-btn" onClick={()=>setLanguage(language==="en"?"ar":"en")}>
        {language==="en"?"العربية":"English"}
      </button>
      <button className="settings-btn" onClick={()=>setTheme(theme==="light"?"dark":"light")} aria-label="Toggle theme">
        {theme==="light"?"🌙":"☀️"}
      </button>
    </div>
  );
}