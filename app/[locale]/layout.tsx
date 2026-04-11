import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { hasLocale } from "use-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import Header from "@/components/common/Header";
import { PAGE_PADDING_X, ROOT_LAYOUT_HEADER_HEIGHT } from "@/lib/utils";
import { ConvexClientProvider } from "@/providers/convex-provider";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Co-Worker - Help you manage your daily tasks efficiently",
  description: "",
  //manifest: "/manifest.json",
  keywords: [
    "coworker",
    "collaboration",
    "teamwork",
    "productivity",
    "remote work",
    "project management",
    "communication",
    "task management",
    "file sharing",
    "team collaboration",
    "time tracking",
    "team productivity",
    "work management",
    "collaborative tools",
    "team communication",
  ],
  authors: [{ name: "Co-Worker Team" }],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Local Guide",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    // apple: [
    //   { url: "../public/icon-192x192.png", sizes: "192x192" },
    //   { url: "../public/icon-512x512.png", sizes: "512x512" },
    // ],
  },
  openGraph: {
    title: "Co-Worker - Help you manage your daily tasks efficiently",
    description: "",
    type: "website",
    siteName: "Co-Worker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Co-Worker - Help you manage your daily tasks efficiently",
    description: "",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <ConvexAuthNextjsServerProvider>
      <html lang={locale} suppressHydrationWarning>
        <body
          style={
            {
              "--header-h": `${ROOT_LAYOUT_HEADER_HEIGHT}px`,
              "--page-px": `${PAGE_PADDING_X}px`,
            } as never
          }
          className={`${montserrat.variable} ${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-zinc-50 font-sans dark:bg-black`}
        >
          <NextIntlClientProvider>
            <ConvexClientProvider>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                <Header />
                <main className="pt-(--header-h) w-full">{children}</main>
              </ThemeProvider>
            </ConvexClientProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ConvexAuthNextjsServerProvider>
  );
}
