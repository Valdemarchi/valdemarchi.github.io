import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ремонт ТНВД и Common Rail в Нефтеюганске`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "ремонт ТНВД",
    "ремонт форсунок",
    "Common Rail",
    "диагностика ТНВД",
    "дизельный сервис",
    "Нефтеюганск",
    "ремонт топливной аппаратуры",
    "Дизель Сервис Капиталка86",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  applicationName: site.name,
  category: "auto repair",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ремонт ТНВД и Common Rail в Нефтеюганске`,
    description: site.description,
    images: [
      {
        url: "/content.png",
        width: 1200,
        height: 740,
        alt: `${site.name} — визитная карточка сервиса`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ремонт ТНВД и Common Rail в Нефтеюганске`,
    description: site.description,
    images: ["/content.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body className={`${inter.className} bg-[#0B1220] text-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
