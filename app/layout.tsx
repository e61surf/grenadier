import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { PortalChrome } from "@/components/portal/portal-chrome";
import "./globals.css";
import "./site.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Grenadier Technical Reference | Filbey & Associates / e61 Labs",
    template: "%s · Grenadier Technical Reference",
  },
  description:
    "Independent Filbey & Associates / e61 Labs technical reference for INEOS Grenadier diagnostics, multiplex architecture, UDS, towing, and audio. Not affiliated with INEOS Automotive.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className={`portal ${inter.className}`}>
        <PortalChrome>{children}</PortalChrome>
      </body>
    </html>
  );
}
