import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Bloom-ty | On-Demand Beauty Services & Stylist Training Platform",
  description:
    "Bloom-ty is a community-powered beauty platform connecting clients with certified stylists while training the next generation of beauty professionals through guided, hands-on experience.",
  applicationName: "Bloom-ty",
  authors: [{ name: "Bloom-ty" }],
  keywords: [
    "on-demand beauty services",
    "beauty stylist platform",
    "beauty training program",
    "licensed stylists",
    "beauty trainees",
    "beauty careers",
    "community beauty services",
    "professional beauty training",
  ],
  metadataBase: new URL("https://bloom-ty.com"),
  openGraph: {
    title: "Bloom-ty | Community-Powered Beauty Services",
    description:
      "Book trusted beauty professionals or join Bloom-ty as a stylist or trainee. Training, opportunity, and community—designed for you.",
    url: "https://bloom-ty.com",
    siteName: "Bloom-ty",
    type: "website",
    images: [
      {
        url: "https://bloom-ty.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bloom-ty Beauty Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@bloomty",
    title: "Bloom-ty | Beauty that Blooms",
    description:
      "On-demand beauty services and professional training for stylists and trainees.",
    images: ["https://bloom-ty.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
