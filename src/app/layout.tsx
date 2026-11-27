import type { Metadata } from "next";
import "@fontsource/anton/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://pacificautobody.com"),
  title: {
    default: "Pacific Auto Body | Expert Collision Repair in Gardena, CA",
    template: "%s | Pacific Auto Body"
  },
  description: "Pacific Auto Body offers expert auto body and collision repair services in Gardena, CA. Family-owned with over 25 years of experience and a minimum 5-year warranty.",
  keywords: ["auto body repair", "collision repair", "Gardena CA", "car paint", "frame straightening", "scratch repair", "bumper repair", "dent removal"],
  authors: [{ name: "Pacific Auto Body" }],
  creator: "Pacific Auto Body",
  publisher: "Pacific Auto Body",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pacificautobody.com",
    siteName: "Pacific Auto Body",
    title: "Pacific Auto Body | Expert Collision Repair in Gardena, CA",
    description: "Expert auto body and collision repair in Gardena, CA. 25+ years experience, 5-year warranty, 100% free estimates.",
    images: [
      {
        url: "/img/shop-floor.jpg",
        width: 1200,
        height: 630,
        alt: "Pacific Auto Body Repair Workshop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pacific Auto Body | Expert Collision Repair in Gardena, CA",
    description: "Expert auto body and collision repair in Gardena, CA. 25+ years experience, 5-year warranty.",
    images: ["/img/shop-floor.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col font-sans pb-[76px] lg:pb-0"
      >
        {/* JSON-LD for Local Business SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoBodyShop",
              "name": "Pacific Auto Body",
              "image": "https://pacificautobody.com/img/shop-floor.jpg",
              "@id": "https://pacificautobody.com",
              "url": "https://pacificautobody.com",
              "telephone": "(424) 208-2113",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "17014 S Western Ave",
                "addressLocality": "Gardena",
                "addressRegion": "CA",
                "postalCode": "90247",
                "addressCountry": "US"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "08:00",
                  "closes": "17:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Saturday"],
                  "opens": "08:00",
                  "closes": "12:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/pacificautobody",
                "https://www.instagram.com/pacificautobody"
              ]
            })
          }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
