import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-changer/theme-provider";
import { Toaster } from "sonner";
import { Raleway } from "next/font/google";
import localFont from 'next/font/local'
import { absoluteURL, createMetaAlternates, KEYWORDS } from "@/lib/utils";
import { WebSite, WithContext } from 'schema-dts'
import { getServerTranslation } from "@/i18n/server";
import { getLocale } from "@/i18n/get-locale";
import I18nProvider from "@/i18n/provider";

const arArchy = localFont({
  src: [
    {
      path: "./fonts/ar-archy/thin.ttf",
      weight: "100",
      style: "normal"
    },
    {
      path: "./fonts/ar-archy/extralight.ttf",
      weight: "200",
      style: "normal"
    },
    {
      path: "./fonts/ar-archy/regular.ttf",
      weight: "400",
      style: "normal"
    },
    {
      path: "./fonts/ar-archy/thin.ttf",
      weight: "200",
      style: "normal"
    },
  ],
  variable: "--font-archy",
  display: "swap"
})

const kamar = localFont({
  src: "./fonts/kamar.ttf",
  variable: "--font-kamar",
  preload: true
})

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["cyrillic","latin","cyrillic-ext","latin-ext"],
})

export interface RootLayoutProps{
  children: React.ReactNode;
}

export async function generateMetadata(): Promise<Metadata> {
  const {locale} = await getLocale()
  const {t} = await getServerTranslation(undefined,undefined,locale)
  return {
    metadataBase: new URL(absoluteURL()),
    title: {
      absolute: t("appName"),
      template: `%s | ${t("appName")}`
    },
    description: t("appDescription"),
    alternates: createMetaAlternates(),
    authors: {
      url: "https://github.com/Arsen-2005",
      name: t("author")
    },
    applicationName: t("appName"),
    icons: {
      icon: [
        {
          media: "(prefers-color-scheme: dark)",
          url: "/favicon-dark.ico",
          href: "/favicon-dark.ico",
          type: "image/x-icon"
        },
        {
          media: "(prefers-color-scheme: light)",
          url: "/favicon.ico",
          href: "/favicon.ico",
          type: "image/x-icon"
        },
        {
          media: "(prefers-color-scheme: dark)",
          url: "/app-dark.png",
          href: "/app-dark.png",
          sizes: "192x192",
          type: "image/png"
        },
        {
          media: "(prefers-color-scheme: light)",
          url: "/app-icon.png",
          href: "/app-icon.png",
          sizes: "192x192",
          type: "image/png"
        }
      ],
      apple: [
        {
          media: "(prefers-color-scheme: dark)",
          url: "/app-dark.png",
          href: "/app-dark.png",
          sizes: "192x192",
          type: "image/png"
        },
        {
          media: "(prefers-color-scheme: light)",
          url: "/app-icon.png",
          href: "/app-icon.png",
          sizes: "192x192",
          type: "image/png"
        }
      ],
    },
    keywords: KEYWORDS,
    openGraph: {
      title: t("appName"),
      description: t("appDescription"),
      url: absoluteURL(),
      locale,
      siteName: t("appName"),
      type: "website",
      images: {
        url: absoluteURL(t("og-image")),
        width: 1200,
        height: 630
      }
    },
    twitter: {
      images: [{
        url: absoluteURL(t("og-image")),
        width: 1200,
        height: 630
      }],
      card: "summary_large_image",
      title: t("appName"),
      description: t("appDescription"),
    },
    verification: {
      google: "bVrBx7_N7HVVVrC3gk9CwfbykFwxjjIUSM_Je6SEfkE" 
    }
  }
}

export const viewport: Viewport = {
  themeColor: "#466934"
}

export default async function RootLayout({
  children,
}: Readonly<RootLayoutProps>) {
  const {locale} = await getLocale()
  const {t} = await getServerTranslation(undefined,undefined,locale)
  const jsonLd: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: t("appName"),
    description: t("appDescription"),
    url: absoluteURL(),
    inLanguage: locale,
  }
  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${arArchy.variable} ${kamar.variable} ${raleway.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <I18nProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
