import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.scss";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import skills from "@/data/skills.json";
import { socialItems } from "@/lib/social-items";
import { siteConfig } from "@/lib/site";

const montserrat = localFont({
  src: [
    {
      path: "../../public/fonts/Montserrat/Montserrat-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Montserrat/Montserrat-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

type LocaleParams = {
  locale: string;
};

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<LocaleParams>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Metadata" });
  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, `/${item}`]),
  );

  return {
    metadataBase: new URL(siteConfig.url),
    title: t("title"),
    description: t("description"),
    applicationName: siteConfig.name,
    category: "Portfolio",
    icons: {
      icon: "/images/MyLogo.png",
      apple: "/images/MyLogo.png",
      other: {
        rel: "apple-touch-icon-precomposed",
        url: "/images/MyLogo.png",
      },
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...languages,
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName: siteConfig.name,
      images: [
        {
          url: "/images/og-image.png",
          width: 1200,
          height: 630,
          alt: t("ogImageAlt"),
        },
      ],
      locale: locale === "es" ? "es_CO" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_CO"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/images/og-image.png"],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const tA11y = await getTranslations({
    locale,
    namespace: "Accessibility",
  });
  const tMetadata = await getTranslations({
    locale,
    namespace: "Metadata",
  });
  const tInfo = await getTranslations({ locale, namespace: "MyInfo" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    url: `${siteConfig.url}/${locale}`,
    image: `${siteConfig.url}/images/My-Photo.png`,
    jobTitle: tInfo("position"),
    description: tMetadata("description"),
    email: siteConfig.email,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: tInfo("university.name"),
    },
    sameAs: socialItems
      .filter((item) => item.info.link.startsWith("http"))
      .map((item) => item.info.link),
    knowsAbout: Object.values(skills.skills).flatMap((group) =>
      group.list.map((skill) => skill.name),
    ),
  };

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          {tA11y("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          {children}
        </NextIntlClientProvider>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
