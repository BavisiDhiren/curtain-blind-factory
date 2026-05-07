import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { organizationSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://curtainandblindfactory.com"),
  title: {
    default: "Curtain & Blinds Factory | Premium Curtains & Blinds Malaysia",
    template: "%s | Curtain & Blinds Factory Malaysia",
  },
  description:
    "Malaysia's trusted curtain and blinds supplier. Premium window treatments for hotels, offices, and homes across Peninsular Malaysia, East Malaysia & Singapore. Free measurement & installation.",
  keywords: [
    "curtains Malaysia",
    "blinds Malaysia",
    "curtain supplier KL",
    "blinds supplier Kuala Lumpur",
    "hotel curtains Malaysia",
    "office blinds Malaysia",
    "window treatments Malaysia",
    "curtain installation Malaysia",
    "blinds installation Penang",
    "curtain supplier Johor Bahru",
    "motorized blinds Malaysia",
    "blackout curtains Malaysia",
    "curtain and blinds factory",
    "Artwork Fabrics",
  ],
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "https://curtainandblindfactory.com",
    siteName: "Curtain & Blinds Factory",
    title: "Curtain & Blinds Factory | Premium Window Treatments Malaysia",
    description:
      "Premium curtains & blinds for hotels, offices, and homes. Serving all of Malaysia & Singapore.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Curtain & Blinds Factory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curtain & Blinds Factory Malaysia",
    description: "Premium curtains & blinds for hotels, offices, and homes across Malaysia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: "https://curtainandblindfactory.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
