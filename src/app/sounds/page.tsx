import SoundsContent from "@/components/contents/sounds";
import { getServerTranslation } from "@/i18n/server";
import { getSounds } from "@/lib/sounds";
import { absoluteURL, createMetaAlternates, KEYWORDS } from "@/lib/utils";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
     const sounds = await getSounds()
     const {t} = await getServerTranslation("pages","allSounds.page")
     const {t: appTxt} = await getServerTranslation()
     return {
          title: t("title"),
          description: t("description"),
          keywords: ["ambience","ambience sounds",...sounds.map(val=>val.id),"sound",...KEYWORDS],
          openGraph: {
               title: t("title"),
               description: t("description"),
               url: absoluteURL("/sounds"),
               siteName: appTxt("appName"),
               type: "website",
               images: {
                    url: absoluteURL(appTxt("og-image")),
                    width: 1200,
                    height: 630
               }
          },
          twitter: {
               images: [{
                    url: absoluteURL(appTxt("og-image")),
                    width: 1200,
                    height: 630
               }],
               card: "summary_large_image",
               title: t("title"),
               description: t("description"),
          },
          alternates: createMetaAlternates("/sounds"),
     }
}

export default async function SoundsPage() {
     const sounds = await getSounds()
     return (
          <SoundsContent sounds={sounds}/>
     )
}