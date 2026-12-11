import { KeyPrefix, Namespace, TFunction } from "i18next";

export type LangCodeType = "en" | "hy" | "ru" | "ka";
type CountryCodeType = "us" | "am" | "ru" | "ge";

export interface ILanguage {
  code: LangCodeType;
  countryCode: CountryCodeType;
  label: string;
}

export type TypedTFunction<Ns extends Namespace = "common", KPrefix extends KeyPrefix<Ns> = undefined> = TFunction<Ns, KPrefix>;