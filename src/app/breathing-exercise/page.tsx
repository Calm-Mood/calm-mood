import ExerciseContent from "@/components/contents/exercise";
import { getServerTranslation } from "@/i18n/server";
import { absoluteURL, createMetaAlternates } from "@/lib/utils";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
     const {t} = await getServerTranslation("pages","breathingExercise")
     const {t: appTxt} = await getServerTranslation()
     return {
          title: t("title"),
          description: t("description"),
          openGraph: {
               title: t("title"),
               description: t("description"),
               url: absoluteURL("/breathing-exercise"),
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
          alternates: createMetaAlternates("/breathing-exercise"),
     }
}

export default function BreathingExercisePage() {
     return (
          <ExerciseContent/>
     );
}
