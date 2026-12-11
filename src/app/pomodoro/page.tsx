import PomodoroContent from "@/components/contents/pomodoro";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, createMetaAlternates, KEYWORDS } from "@/lib/utils";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
     const {t} = await getServerTranslation("pages","pomodoro");
     const {t: appTxt} = await getServerTranslation()
     return {
          title: t("title"),
          description: t("description"),
          keywords: ["pomodoro","pomodoro method","work and rest without burnout","pomodoro timer",...KEYWORDS],
          openGraph: {
               title: t("title"),
               description: t("description"),
               url: absoluteURL("/pomodoro"),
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
          alternates: createMetaAlternates("/pomodoro"),
     }
}

export default async function PomodoroPage(){
     return (
          <PomodoroContent/>
     )
}