import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import { defaultBusiness } from "@/config/business";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.example"),
  title: {
    default: `${defaultBusiness.businessName} — ${defaultBusiness.eyebrow}`,
    template: `%s — ${defaultBusiness.businessName}`
  },
  description: defaultBusiness.description,
  keywords: ["beleza", "estética", "salão premium", "beauty studio", "Luxury Beauty"],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${defaultBusiness.businessName} — ${defaultBusiness.slogan}`,
    description: defaultBusiness.description,
    type: "website",
    locale: "pt_BR",
    siteName: defaultBusiness.businessName
  },
  twitter: {
    card: "summary_large_image",
    title: `${defaultBusiness.businessName} — ${defaultBusiness.slogan}`,
    description: defaultBusiness.description
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  colorScheme: "light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const confirmedBusinessData = process.env.NEXT_PUBLIC_BUSINESS_DATA_CONFIRMED === "true";
  const jsonLd = buildLocalBusinessJsonLd(defaultBusiness);

  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        {confirmedBusinessData ? (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        ) : null}
      </body>
    </html>
  );
}
