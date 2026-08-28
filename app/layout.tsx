import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";
import "./locale.css";

export const metadata: Metadata = {
  title: "Fieldnote — Autonomous sales intelligence",
  description: "Evidence-backed autonomous lead discovery and account research.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = (await cookies()).get("fieldnote-locale")?.value === "zh" ? "zh" : "en";
  return (
    <html lang={locale === "zh" ? "zh-CN" : "en"}>
      <body><LocaleProvider initialLocale={locale}>{children}</LocaleProvider></body>
    </html>
  );
}
