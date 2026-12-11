import NotFoundContent from "@/components/contents/not-found";
import { Metadata } from "next";
import { getServerTranslation } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
     const {t} = await getServerTranslation(undefined,"notFound")
     return {
          title: t("metaTitle")
     }
}
export default function NotFound(){
     return (
          <NotFoundContent/>
     )
}