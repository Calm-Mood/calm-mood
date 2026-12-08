import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { RootLayoutProps } from "../layout";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";

export async function generateMetadata({params}: RootLayoutProps): Promise<Metadata> {
     const {locale} = await params;
     if (!hasLocale(routing.locales, locale)) return notFound()
     const t = await getTranslations({
          locale,
          namespace: "notFound"
     });
     return {
          title: t("metaTitle")
     }
}

export default function CatchAll(): void{
     notFound();
}