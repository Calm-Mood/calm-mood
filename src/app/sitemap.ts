import { MetadataRoute } from "next";
import { absoluteURL } from "@/lib/utils";

export const dynamic = "force-static"

export default function Sitemap(): MetadataRoute.Sitemap{
     const routes = [
          "/",
          "/breathing-exercise",
          "/sounds"
     ]
     return routes.map(route=>{
          const priority = route === "/" ? 1 : 0.8;
          return {
               url: absoluteURL(route),
               lastModified: new Date(),
               changeFrequency: "weekly",
               priority,
          }
     })
}