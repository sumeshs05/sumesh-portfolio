import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const TITLE = "Sumesh S — General Manager, Product Management";
const DESCRIPTION =
  "Sumesh S — General Manager, Product Management at Swiggy. 12 years shipping consumer products, 7+ years at Swiggy. Case studies, experience, and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sumesh S",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#0a0b10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Sets the recruiter/manager view before first paint (?view=recruiter
            links work too), so there is no flash of the wrong layout. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var q=new URLSearchParams(location.search).get('view');var v=(q==='recruiter'||q==='manager')?q:localStorage.getItem('portfolio-view');if(v==='recruiter')document.documentElement.setAttribute('data-view','recruiter')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full bg-background font-sans text-text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-primary"
        >
          Skip to content
        </a>
        {/* The photo glow bleeds past the viewport edge. Clipping a wrapper (not the
            body) stops sideways wobble on phones and keeps the sticky nav working. */}
        <div className="overflow-x-clip">{children}</div>
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
