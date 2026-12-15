import type React from "react";
import type { Metadata } from "next";
import ClientLayout from "./ClientLayout";
import ServiceWorkerProvider from "@/components/ServiceWorkerProvider";

import "./globals.css";

const SITE_URL = "https://hkroastdynasty.com";
const SITE_NAME = "HK Roast Dynasty";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "HK Roast Dynasty | Authentic Chinese Cuisine",
    template: "%s | HK Roast Dynasty",
  },

  description:
    "Discover authentic Hong Kong roast and traditional Chinese cuisine at HK Roast Dynasty. Enjoy delicious roast duck, char siu, siu yuk, and Cantonese specialties.",

  keywords: [
    "HK Roast Dynasty",
    "Chinese Restaurant",
    "Hong Kong Roast",
    "Hong Kong Roast Duck",
    "Chinese BBQ",
    "Cantonese Cuisine",
    "Roast Duck",
    "Siu Yuk",
    "Char Siu",
    "Chinese Roasted Pork",
    "Chinese Food",
    "Traditional Chinese Cuisine",
    "Cantonese BBQ",
    "Chinese Rice Meals",
    "Chinese Noodles",
    "Chinese Appetizers",
    "Authentic Chinese Food Philippines",
    "Chinese Restaurant Philippines",
    "Chinese Food Menu",
    "Hong Kong Cuisine",
    "Chinese Dining",
  ],

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  referrer: "origin-when-cross-origin",
  manifest: "/manifest.json",

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "HK Roast Dynasty | Authentic Chinese Cuisine",
    description:
      "Explore the flavors of authentic Hong Kong roast and traditional Cantonese cuisine. Discover our Chinese food menu featuring roast duck, char siu, siu yuk, and more.",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "HK Roast Dynasty Chinese Restaurant",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HK Roast Dynasty | Chinese Restaurant",
    description:
      "Authentic Hong Kong roast, Chinese BBQ, and traditional Cantonese specialties.",
    images: [`${SITE_URL}/og-image.jpg`],
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: SITE_NAME,
    startupImage: [
      {
        url: "/apple-splash-2048-2732.jpg",
        media: "(device-width: 1024px) and (device-height: 1366px)",
      },
      {
        url: "/apple-splash-1668-2388.jpg",
        media: "(device-width: 834px) and (device-height: 1194px)",
      },
    ],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon192_rounded.png", sizes: "192x192", type: "image/png" },
      { url: "/icon512_rounded.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icon180_rounded.png", sizes: "180x180", type: "image/png" },
      { url: "/icon192_rounded.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/icon512_rounded.png",
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
      },
    ],
  },

  category: "food",
  classification: "Chinese Restaurant",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },

  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#292929" },
    { media: "(prefers-color-scheme: dark)", color: "#1f1f1f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Restaurant Schema
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      "HK Roast Dynasty serves authentic Hong Kong roast and traditional Chinese cuisine, specializing in roast duck, siu yuk, char siu, and Cantonese specialties.",
    servesCuisine: ["Chinese", "Hong Kong Cuisine", "Cantonese"],
    priceRange: "₱₱-₱₱₱",
    currenciesAccepted: "PHP",
    menu: `${SITE_URL}/menu`,
    hasMenu: {
      "@type": "Menu",
      "@id": `${SITE_URL}/#menu`,
      name: "HK Roast Dynasty Chinese Restaurant Menu",
      url: `${SITE_URL}/menu`,
    },
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      "HK Roast Dynasty specializes in Hong Kong roast, Chinese BBQ, and authentic Cantonese cuisine.",
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Explore the authentic Chinese cuisine and menu of HK Roast Dynasty.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-PH",
  };

  // Menu Schema
  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}/#menu`,
    name: "HK Roast Dynasty Chinese Restaurant Menu",
    description:
      "Explore our selection of Hong Kong roast, traditional Chinese BBQ, and Cantonese specialties.",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Hong Kong Roast",
        description:
          "Traditional Hong Kong roasted meat specialties, including roast duck and other signature roasts.",
      },
      {
        "@type": "MenuSection",
        name: "Chinese BBQ",
        description:
          "Classic Cantonese barbecue favorites, including char siu and siu yuk.",
      },
      {
        "@type": "MenuSection",
        name: "Cantonese Specialties",
        description:
          "Traditional Chinese dishes inspired by authentic Cantonese cooking.",
      },
      {
        "@type": "MenuSection",
        name: "Rice and Noodles",
        description: "Chinese rice meals and noodle dishes.",
      },
      {
        "@type": "MenuSection",
        name: "Chinese Appetizers",
        description: "Chinese-style starters and traditional appetizers.",
      },
      {
        "@type": "MenuSection",
        name: "Beverages",
        description: "Drinks and refreshments to complement your meal.",
      },
    ],
    inLanguage: "en-PH",
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Menu",
        item: `${SITE_URL}/menu`,
      },
    ],
  };

  return (
    <html lang="en-PH">
      <head>
        {/* Restaurant Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantSchema),
          }}
        />

        {/* Organization Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* Menu Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(menuSchema),
          }}
        />

        {/* Breadcrumb Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />

        {/* Open Graph */}
        <meta property="og:image" content={`${SITE_URL}/og-image.jpg`} />
        <meta
          property="og:image:secure_url"
          content={`${SITE_URL}/og-image.jpg`}
        />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="HK Roast Dynasty Chinese Restaurant"
        />

        {/* Twitter Card */}
        <meta name="twitter:image" content={`${SITE_URL}/og-image.jpg`} />

        {/* Performance Optimization */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Preload Hero Image */}
        <link rel="preload" as="image" href="/hero-image.jpg" />

        {/* Additional Meta Tags */}
        <meta name="format-detection" content="telephone=yes" />
        <meta name="language" content="English" />
        <meta name="rating" content="general" />
        <meta name="HandheldFriendly" content="True" />
        <meta name="MobileOptimized" content="320" />

        {/* Canonical URL */}
        <link rel="canonical" href={SITE_URL} />

        {/* Sitemap */}
        <link
          rel="sitemap"
          type="application/xml"
          href={`${SITE_URL}/sitemap.xml`}
        />
      </head>

      <body>
        <ServiceWorkerProvider />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
