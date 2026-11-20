import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header, Footer } from "@/widgets";
import { cn } from "@/shared/api/utils";
import { QueryProvider } from "@/shared/api/query-provider";
import { Preloader } from "@/widgets";
import { FloatingContacts } from "@/widgets/floating-contacts/FloatingContacts";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");

  return {
    title: t("siteTitle"),
    description: t("siteDescription"),
    icons: { icon: "#" },
  };
}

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
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Preloader />
          <QueryProvider>
            <Header />
            {children}
            <Footer />
            <FloatingContacts />
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
