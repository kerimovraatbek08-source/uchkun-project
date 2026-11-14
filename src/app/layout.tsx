import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header, Footer } from "@/widgets";
import { cn } from "@/shared/api/utils";
import { QueryProvider } from "@/shared/api/query-provider";
import { Preloader } from "@/widgets";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

import "./globals.css";

export const metadata: Metadata = {
  title: "Uchkun",
  description: "Надежное производство во благо Кыргызстана",
  icons: {
    icon: "#",
  },
};

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);

  return (
    <html lang={locale} className={cn("h-full antialiased", inter.variable)}>
      <body className="flex min-h-dvh flex-col">
        <Preloader />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <QueryProvider>
            <Header />
            {children}
            <Footer />
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
