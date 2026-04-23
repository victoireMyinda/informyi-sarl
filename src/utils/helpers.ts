import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";
import { LanguageCode, Translation } from "@/types";

export const translations: Record<LanguageCode, Translation> = {
  fr,
  en
};

export const cx = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

export const formatDate = (dateIso: string, locale: LanguageCode) =>
  new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(dateIso));
