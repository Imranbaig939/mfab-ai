import type { Metadata, Viewport } from "next";
import "../styles/index.css";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "MFAB - Creative Tech Company",
    template: "%s | MFAB",
  },
  description:
    "MFAB is a modern Tech Solution provider tailored to your business needs. We offer Software Solutions, Dashboard Development, Mobile App Development, and GIS services to help you grow your business.",
  keywords: [
    "Tech Solution",
    "Mobile App Development",
    "GIS Services",
    "Dashboard Development",
    "Business Analysis",
    "Data Analysis",
    "Data Visualization",
  ],
  authors: [{ name: "MFAB Team" }],
  creator: "MFAB",
  metadataBase: new URL("https://MFAB-AI.com/"),
  openGraph: {
    title: "MFAB - Creative Tech Company",
    description:
      "Improve your business with MFAB's innovative Tech Solutions.",
    url: "https://MFAB-AI.com/",
    siteName: "MFAB",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MFAB Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MFAB - Creative Agency & Portfolio",
    description:
      "Showcase your creative work with MFAB, a modern Next.js portfolio template.",
    images: ["/og-image.jpg"],
    creator: "@yourtwitterhandle",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
