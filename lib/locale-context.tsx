"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import enMessages from "@/messages/en.json";
import esMessages from "@/messages/es.json";

const messagesByLocale = {
  en: enMessages,
  es: esMessages,
} as const;

export type Locale = keyof typeof messagesByLocale;
export type PortfolioMessages = (typeof messagesByLocale)[Locale];

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: PortfolioMessages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  defaultLocale = "es",
}: {
  children: ReactNode;
  defaultLocale?: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return defaultLocale;
    }

    const storedLocale = window.localStorage.getItem("lang");

    if (storedLocale === "en" || storedLocale === "es") {
      return storedLocale;
    }

    return defaultLocale;
  });

  useEffect(() => {
    window.localStorage.setItem("lang", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      messages: messagesByLocale[locale],
    }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function usePortfolioLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("usePortfolioLocale must be used within a LocaleProvider");
  }

  return context;
}