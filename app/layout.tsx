import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/app/_lib/languageContext";

export const metadata: Metadata = {
  title: "Drive.log — Every Drive, Documented",
  description:
    "Record your drives with one tap. Automatically track GPS routes, speed, and altitude to preserve your driving experiences forever.",
  keywords: [
    "drive log",
    "GPS tracker",
    "route recording",
    "iOS app",
    "driving app",
    "ドライブ記録",
  ],
  metadataBase: new URL("https://drivelog.app"),
  openGraph: {
    title: "Drive.log — Every Drive, Documented",
    description: "Record your drives with one tap. Track GPS routes, speed, and altitude.",
    url: "https://drivelog.app",
    siteName: "Drive.log",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Drive.log" }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drive.log — Every Drive, Documented",
    description: "Record your drives with one tap. Track GPS routes, speed, and altitude.",
  },
  icons: {
    icon: "/images/app-icon-placeholder.svg",
    apple: "/images/app-icon-placeholder.svg",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Drive.log",
  operatingSystem: "iOS",
  applicationCategory: "UtilitiesApplication",
  offers: { "@type": "Offer", price: "0" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
