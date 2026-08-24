import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";
import { LocaleProvider } from "@/lib/locale-context";
import Header from "@/components/layout/header";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dilan Felipe Bernal Castaño | Software Engineer",
  icons: {
    icon: "/public/images/MyLogo.png",
    apple: "/public/images/MyLogo.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/public/images/MyLogo.png",
    },
  },
  category: "Portfolio",
  description: "Portafolio de Dilan Felipe Bernal Castaño",
  openGraph: {
    title: "Dilan Bernal | Software Engineer",
    description:
      "Portafolio personal de Dilan Bernal, estudiante de Ingeniería de Software.",

    url: "https://dilan-portfolio.vercel.app/",
    siteName: "Dilan Bernal",
    images: [
      {
        url: "https://dilan-portfolio.vercel.app/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dilan Bernal | Software Engineer",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider>
          <Header />
          {children}
        </LocaleProvider>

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
