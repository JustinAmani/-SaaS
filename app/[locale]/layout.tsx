import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/routing";
import { Inter, Noto_Naskh_Arabic, Noto_Sans_SC, Noto_Sans_JP } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoArabic = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabic", weight: ["400", "500", "600", "700"] });
const notoSC = Noto_Sans_SC({ subsets: ["latin"], variable: "--font-sc", weight: ["400", "500", "700"] });
const notoJP = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-jp", weight: ["400", "500", "700"] });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  const metaTitles: Record<string, string> = {
    fr: "CyberGuard – Protection Cybersécurité",
    en: "CyberGuard – Cybersecurity Protection",
    es: "CyberGuard – Protección de Ciberseguridad",
    ar: "CyberGuard – حماية الأمن السيبراني",
    zh: "CyberGuard – 网络安全防护",
    pt: "CyberGuard – Proteção de Cibersegurança",
    ru: "CyberGuard – Киберзащита",
    de: "CyberGuard – Cybersicherheitsschutz",
    ja: "CyberGuard – サイバーセキュリティ保護",
    hi: "CyberGuard – साइबर सुरक्षा",
  };

  return {
    title: metaTitles[locale] ?? metaTitles.fr,
    description: t("subtitle"),
    alternates: {
      languages: {
        fr: "/fr",
        en: "/en",
        es: "/es",
        ar: "/ar",
        zh: "/zh",
        pt: "/pt",
        ru: "/ru",
        de: "/de",
        ja: "/ja",
        hi: "/hi",
      },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();
  const isRTL = locale === "ar";

  const fontClass = locale === "ar"
    ? notoArabic.variable
    : locale === "zh"
    ? notoSC.variable
    : locale === "ja"
    ? notoJP.variable
    : inter.variable;

  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      className={`${fontClass} ${inter.variable}`}
    >
      <body className="font-sans antialiased bg-gray-950 text-white">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
