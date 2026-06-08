import ko from "@/messages/ko.json";
import en from "@/messages/en.json";

export type Locale = "ko" | "en";

const catalogs = { ko, en } as const;

export type MessageKey = keyof typeof ko;

export function t(locale: Locale, key: MessageKey): string {
  return catalogs[locale][key] ?? catalogs.ko[key] ?? key;
}
