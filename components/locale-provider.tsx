"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { reverseTranslations, translations } from "@/lib/i18n";

type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void };
const LocaleContext = createContext<LocaleContextValue>({ locale: "en", setLocale: () => undefined });

const translatableAttributes = ["placeholder", "aria-label", "title"] as const;

function translateDocument(locale: Locale) {
  const dictionary = locale === "zh" ? translations : reverseTranslations;
  const root = document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "CODE", "KBD"].includes(parent.tagName) || parent.closest("[data-no-translate]")) return NodeFilter.FILTER_REJECT;
      return node.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const raw = node.nodeValue ?? "";
    const trimmed = raw.trim();
    const translated = dictionary[trimmed];
    if (translated) node.nodeValue = raw.replace(trimmed, translated);
  });
  root.querySelectorAll<HTMLElement>("input, textarea, button, a, select").forEach((element) => {
    translatableAttributes.forEach((attribute) => {
      const current = element.getAttribute(attribute);
      if (current && dictionary[current]) element.setAttribute(attribute, dictionary[current]);
    });
  });
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
}

export function LocaleProvider({ children, initialLocale }: { children: React.ReactNode; initialLocale: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const applying = useRef(false);
  const apply = useCallback((nextLocale: Locale) => {
    if (applying.current) return;
    applying.current = true;
    translateDocument(nextLocale);
    queueMicrotask(() => { applying.current = false; });
  }, []);

  useLayoutEffect(() => {
    apply(locale);
    const observer = new MutationObserver(() => {
      if (!applying.current) requestAnimationFrame(() => apply(locale));
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [apply, locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    localStorage.setItem("fieldnote-locale", nextLocale);
    document.cookie = `fieldnote-locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() { return useContext(LocaleContext); }
