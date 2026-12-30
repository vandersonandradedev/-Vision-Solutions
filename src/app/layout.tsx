import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionHud, MotionProvider } from "@/components/layout/motion-controller";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Navbar } from "@/components/layout/navbar";
import { RouteFooter } from "@/components/layout/route-footer";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const siteUrl = "https://visionsolutions.com.br";
const title = "Vision Solutions | Software Sob Encomenda e Engenharia de Sistemas";
const description =
  "Projetamos e construímos software sob encomenda, sistemas internos proprietários e integrações fiscais SEFAZ para operações reais.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Vision Solutions",
  },
  description,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Vision Solutions",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F4F1",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Vision Solutions",
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Luís",
    addressRegion: "MA",
    addressCountry: "BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-motion="full"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#F4F4F1] text-[#111114] font-sans antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          <SmoothScroll />
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111114] focus:text-[#F4F4F1]"
          >
            Ir para o conteúdo
          </a>
          <Navbar />
          <main id="conteudo">{children}</main>
          <RouteFooter />
          <MotionHud />
        </MotionProvider>
      </body>
    </html>
  );
}
