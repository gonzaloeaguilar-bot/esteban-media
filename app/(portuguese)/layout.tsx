import Script from "next/script";
import { SiteChrome, siteBodyClassName } from "@/components/site-chrome";
import { portugueseRootMetadata } from "@/lib/site-metadata";
import "../globals.css";
import "../../vendor/web-kit/brand-moment/moment.css";
import "../../vendor/web-kit/reading-path/reading-path.css";
import "../cinema.css";

export const metadata = portugueseRootMetadata;

// Third root layout (2026-12-07): one Portuguese (pt-BR) guide. Same chrome and
// styles as the English and Spanish roots; only <html lang> differs, so the
// analytics locale (read from <html lang>) and search engines see Portuguese.
export default function PortugueseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={siteBodyClassName}>
        <SiteChrome>{children}</SiteChrome>
        <Script src="/wk-reading-path-anchors.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
