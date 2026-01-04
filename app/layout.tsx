import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Bloom-ty | Beauty that Blooms Careers",
  description: "Bloom-ty delivers convenient, affordable, high-quality beauty services while empowering beauty professionals with training, support, and opportunities to build sustainable careers.",
  authors: [{ name: "Bloom-ty" }],
  keywords: ["beauty", "careers", "stylists", "trainees", "beauty professionals", "training", "community"],
  openGraph: {
    title: "Bloom-ty | Beauty that Blooms Careers",
    description: "On-demand beauty services powered by community. Join as a stylist or trainee.",
    type: "website",
    images: ["https://lovable.dev/opengraph-image-p98pqg.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@bloomty",
    images: ["https://lovable.dev/opengraph-image-p98pqg.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
