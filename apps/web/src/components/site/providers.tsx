"use client";
import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { translate, type DictKey } from "@/lib/i18n";

/** Keeps <html lang> in sync with the demo language so Bangla typography applies. */
export function LangSync() {
  const lang = useDemo((s) => s.lang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

export function useT() {
  const lang = useDemo((s) => s.lang);
  return (key: DictKey) => translate(lang, key);
}

export function T({ k }: { k: DictKey }) {
  const t = useT();
  return <>{t(k)}</>;
}
