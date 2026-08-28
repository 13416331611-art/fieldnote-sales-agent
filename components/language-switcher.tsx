"use client";

import { Languages } from "lucide-react";
import { useLocale } from "./locale-provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();
  return <label className={`languageSwitcher ${compact ? "compact" : ""}`}>
    <Languages size={15} aria-hidden="true" />
    <span className="srOnly">{locale === "zh" ? "选择界面语言" : "Select interface language"}</span>
    <select aria-label={locale === "zh" ? "选择界面语言" : "Select interface language"} value={locale} onChange={(event) => setLocale(event.target.value as "en" | "zh")}>
      <option value="en">English</option>
      <option value="zh">简体中文</option>
    </select>
  </label>;
}
