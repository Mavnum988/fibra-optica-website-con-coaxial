import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { LiveChat } from "@/components/live-chat"

const inter = Inter({ subsets: ["latin"] })

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arcanetecnologias.com"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Arcane Tecnologías - Fibra Óptica y Telecomunicaciones en Costa Rica",
    template: "%s | Arcane Tecnologías",
  },
  description:
    "Especialistas en instalación de fibra óptica, cámaras de seguridad, redes empresariales y telecomunicaciones en Costa Rica. Servicio profesional 24/7.",
  keywords: [
    "fibra óptica Costa Rica",
    "instalación fibra óptica",
    "cámaras de seguridad",
    "redes empresariales",
    "telecomunicaciones",
    "internet empresarial",
    "cableado estructurado",
    "videovigilancia",
    "Arcane Tecnologías",
  ],
  authors: [{ name: "Arcane Tecnologías" }],
  creator: "Arcane Tecnologías",
  publisher: "Arcane Tecnologías",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: baseUrl,
    title: "Arcane Tecnologías - Fibra Óptica y Telecomunicaciones",
    description:
      "Especialistas en instalación de fibra óptica, cámaras de seguridad y redes empresariales en Costa Rica. Servicio profesional 24/7.",
    siteName: "Arcane Tecnologías",
    images: [
      {
        url: "/images/arcane-logo-hero.png",
        width: 1200,
        height: 630,
        alt: "Arcane Tecnologías - Fibra Óptica Costa Rica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arcane Tecnologías - Fibra Óptica Costa Rica",
    description: "Especialistas en fibra óptica, cámaras de seguridad y telecomunicaciones. Servicio profesional 24/7.",
    images: ["/images/arcane-logo-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: baseUrl,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/arcane-mini-logo.png" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Vercel Analytics */}
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
              `,
            }}
          />
        )}

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Arcane Tecnologías",
              description:
                "Especialistas en instalación de fibra óptica, cámaras de seguridad y redes empresariales en Costa Rica",
              url: baseUrl,
              logo: `${baseUrl}/images/arcane-logo-full.png`,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+506-8888-8888",
                contactType: "customer service",
                availableLanguage: ["Spanish", "English"],
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "CR",
                addressRegion: "San José",
              },
              sameAs: ["https://www.facebook.com/arcanetecnologias", "https://www.instagram.com/arcanetecnologias"],
              serviceArea: {
                "@type": "Country",
                name: "Costa Rica",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Servicios de Telecomunicaciones",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Instalación de Fibra Óptica",
                      description: "Instalación profesional de fibra óptica para hogares y empresas",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cámaras de Seguridad",
                      description: "Instalación y configuración de sistemas de videovigilancia",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Redes Empresariales",
                      description: "Diseño e implementación de redes corporativas",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <WhatsAppFloat />
        <LiveChat />

        {/* Vercel Analytics Script */}
        {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1" && <script src="/_vercel/insights/script.js" defer />}
      </body>
    </html>
  )
}
