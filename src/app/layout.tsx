import type { Metadata } from "next";
import { Instrument_Serif, Inter, Jost, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import LenisProvider from "@/components/motion/LenisProvider";
import { office } from "@/lib/site";

const serifDisplay = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sansBody = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(office.site),
  title: {
    default: `${office.nameShort} | Advocacia desde ${office.foundedYear}`,
    template: `%s | ${office.nameShort}`,
  },
  description:
    "Escritório de advocacia em São Bernardo do Campo/SP com atuação nacional em direito imobiliário e direito do trabalho. Atendimento 100% online.",
  openGraph: {
    siteName: office.nameShort,
    locale: "pt_BR",
    type: "website",
    images: ["/images/site-hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${serifDisplay.variable} ${sansBody.variable} ${playfair.variable} ${jost.variable} antialiased`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-4456246100"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-4456246100');`}
        </Script>
      </body>
    </html>
  );
}
