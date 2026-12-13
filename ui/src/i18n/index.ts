import i18n, { type InitOptions, type Resource, type TOptions } from "i18next";
import { useEffect, useState } from "react";
import { initReactI18next, useTranslation as useReactI18nextTranslation } from "react-i18next";

import { DEFAULT_LOCALE, i18nextResources, supportedLocales } from "./locales";
import { enUiMessages, zhCNUiMessages } from "./ui-messages";

export type AppLocale = "zh-CN" | "en";

export const APP_LOCALE_STORAGE_KEY = "paperclip.locale";
export const APP_DEFAULT_BROWSER_LOCALE: AppLocale = "zh-CN";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMergeMessages(
  base: Record<string, unknown>,
  extra: Record<string, unknown>,
): Record<string, unknown> {
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const existing = merged[key];
    if (isRecord(existing) && isRecord(value)) {
      merged[key] = deepMergeMessages(existing, value);
    } else {
      merged[key] = value;
    }
  }
  return merged;
}

function isTestEnvironment(): boolean {
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, unknown> }).env;
  if (metaEnv?.MODE === "test" || metaEnv?.VITEST) return true;
  if (typeof process !== "undefined" && (process.env.VITEST || process.env.NODE_ENV === "test")) {
    return true;
  }
  return false;
}

function normalizeAppLocale(raw: string | null | undefined): AppLocale | null {
  if (!raw) return null;
  const trimmed = raw.trim().toLowerCase();
  if (trimmed === "zh" || trimmed === "zh-cn" || trimmed === "zh-hans" || trimmed.startsWith("zh-")) {
    return "zh-CN";
  }
  if (trimmed === "en" || trimmed.startsWith("en-")) {
    return "en";
  }
  return null;
}

function resolveInitialLocale(): string {
  if (isTestEnvironment()) {
    return DEFAULT_LOCALE;
  }
  if (typeof window !== "undefined") {
    try {
      const stored = normalizeAppLocale(window.localStorage.getItem(APP_LOCALE_STORAGE_KEY));
      if (stored) return stored;
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
    return APP_DEFAULT_BROWSER_LOCALE;
  }
  return DEFAULT_LOCALE;
}

function buildMergedResources(): Resource {
  const merged: Resource = {};
  for (const [locale, bundle] of Object.entries(i18nextResources)) {
    const translation = isRecord(bundle?.translation) ? bundle.translation : {};
    if (locale === "en") {
      merged[locale] = { translation: deepMergeMessages(translation, enUiMessages) };
    } else if (locale === "zh-CN") {
      merged[locale] = { translation: deepMergeMessages(translation, zhCNUiMessages) };
    } else {
      merged[locale] = bundle;
    }
  }
  return merged;
}

function syncDocumentLanguage(locale: string) {
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = locale;
  }
}

const initialLocale = resolveInitialLocale();

const i18nextOptions: InitOptions = {
  resources: buildMergedResources(),
  lng: initialLocale,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: supportedLocales,
  defaultNS: "translation",
  interpolation: { escapeValue: false },
  returnObjects: false,
  initAsync: false,
};

void i18n.use(initReactI18next).init(i18nextOptions).catch((error: unknown) => {
  console.error("Failed to initialize i18next", error);
});

syncDocumentLanguage(i18n.resolvedLanguage ?? initialLocale);
i18n.on("languageChanged", (lng) => {
  syncDocumentLanguage(lng);
});

export function getAppLocale(): AppLocale {
  return normalizeAppLocale(i18n.resolvedLanguage ?? i18n.language) ?? APP_DEFAULT_BROWSER_LOCALE;
}

export function setAppLocale(locale: AppLocale): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(APP_LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors.
    }
  }
  syncDocumentLanguage(locale);
  void i18n.changeLanguage(locale);
}

export function useAppLocale(): AppLocale {
  const [locale, setLocale] = useState<AppLocale>(() => getAppLocale());

  useEffect(() => {
    const handleChange = () => setLocale(getAppLocale());
    i18n.on("languageChanged", handleChange);
    return () => {
      i18n.off("languageChanged", handleChange);
    };
  }, []);

  return locale;
}

export function t(key: string, options: TOptions = {}) {
  return i18n.t(key, options);
}

export const useTranslation = useReactI18nextTranslation;
export { i18n };
