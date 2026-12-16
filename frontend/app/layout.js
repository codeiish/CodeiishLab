import "./globals.css";
import { siteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, OG_IMAGE } from "@/lib/site";
import { RegisterSW } from "@/components/pwa/RegisterSW";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import { getServerLocale } from "@/lib/i18n/getServerLocale";

/* design.md substitutes: feather/codingo-sans are unavailable, so
   Nunito (800/900) backs --font-feather (display) and Nunito Sans
   (500/700) backs --font-codingo-sans (body).

   Loaded via a plain <link> (below) instead of next/font/google:
   Turbopack's Google-Fonts resolver (@vercel/turbopack-next/internal/
   font/google/font) fails to resolve in this environment and was
   breaking every route's compile — a <link> sidesteps that loader
   entirely while keeping the same font families and weights. */
const feather = { variable: "" };
const codingoSans = { variable: "" };

const BASE = siteUrl();

export const metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "learn to code",
    "learn programming free",
    "coding for beginners",
    "javascript lessons",
    "code with AI",
    "duolingo for coding",
    "programming practice",
    "coding streak",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: BASE,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
};

export const viewport = {
  themeColor: "#ff6a00",
};

export default async function RootLayout({ children }) {
  const locale = await getServerLocale();
  const dir = locale === "fa" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${feather.variable} ${codingoSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@800;900&family=Nunito+Sans:wght@500;700&family=Vazirmatn:wght@500;700;800;900&display=swap"
        />
        <style>{`
          :root { --font-feather: "Nunito", sans-serif; --font-codingo-sans: "Nunito Sans", sans-serif; }
          html[dir="rtl"] { --font-feather: "Vazirmatn", sans-serif; --font-codingo-sans: "Vazirmatn", sans-serif; }
        `}</style>
      </head>
      <body className="min-h-full bg-paper-white font-codingo-sans text-charcoal">
        <RegisterSW />
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
