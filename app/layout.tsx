import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { personalInfo } from "@/constants/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = `${personalInfo.name}, ${personalInfo.title.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: `${personalInfo.headline} ${personalInfo.summary}`,
  authors: [{ name: personalInfo.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description: personalInfo.headline, type: "website", url: "/", siteName: personalInfo.name },
  twitter: { card: "summary_large_image", title, description: personalInfo.headline },
};

export const viewport: Viewport = { themeColor: "#46407f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The desktop sets data-t (day, dusk or night) on <html> once it knows the time in Islamabad.
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
