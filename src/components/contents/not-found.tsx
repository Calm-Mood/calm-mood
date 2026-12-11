"use client"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function NotFoundContent(){
     const {t} = useTranslation(undefined,{
          keyPrefix: "notFound"
     })
     return (
          <div className="p-5 flex justify-center items-center flex-col min-h-screen space-y-3">
               <h1 className="text-7xl tracking-tight font-extrabold lg:text-9xl text-primary text-center">404</h1>
               <p className="font-heading text-3xl md:text-4xl lg:text-[42px] tracking-tight font-bold text-center">{t("title")}</p>
               <p className="text-base md:text-lg font-light text-center">{t("description")}</p>
               <Button asChild>
                    <Link href="/" prefetch={false}>{t("backButton")}</Link>
               </Button>
          </div>
     )
}