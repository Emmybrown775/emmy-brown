import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/header";
import { site } from "@/content/site";
import { token } from "@/lib/tokens";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: token("mint"),
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="overflow-x-clip">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
