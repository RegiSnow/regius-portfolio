import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Regius Goodlive | Healthcare, Technology & Leadership",
  description:
    "The professional portfolio of Regius Goodlive, bringing together healthcare, technology, entrepreneurship and safety through systems thinking.",
  openGraph: {
    title: "Regius Goodlive | Healthcare, Technology & Leadership",
    description:
      "A multidisciplinary professional working across healthcare, technology, entrepreneurship and safety.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3" href="#main">
          Skip to content
        </a>
        <div className="site-canvas">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
