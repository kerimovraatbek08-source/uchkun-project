"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface PageHeroProps {
  title: React.ReactNode;
  description: React.ReactNode;
  bgImage: string;
  breadcrumbs: BreadcrumbItem[];
}

export const PageHero = ({
  title,
  description,
  bgImage,
  breadcrumbs,
}: PageHeroProps) => {
  const t = useTranslations("Common");
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const currentBg = failedSrc === bgImage || !bgImage ? "/Фон.png" : bgImage;

  return (
    <div className="relative flex min-h-[552px] w-full flex-col overflow-hidden sm:min-h-[587px] lg:min-h-[554px]">
      <Image
        src={currentBg}
        alt=""
        fill
        priority
        sizes="100vw"
        onError={() => setFailedSrc(bgImage)}
        className="z-0 object-cover object-center"
      />

      <div className="pointer-events-none absolute inset-0 z-0 bg-black/30" />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#012750]/95 via-[#012750]/60 to-transparent lg:from-[#012750]/90 lg:via-[#012750]/40 lg:to-transparent" />

      <div className="container relative z-10 pt-[100px] lg:pt-[120px]">
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3 text-[14px] leading-none text-white/[0.79] sm:mb-9 sm:gap-4 sm:text-[18px]">
            <Link href="/" className="transition-colors hover:text-white">
            {t("home")}
            </Link>

            {breadcrumbs.map((item, index) => (
              <React.Fragment key={`${item.href}-${index}`}>
                <div className="h-[1px] w-[24px] bg-[#D9D9D9]" />
                <Link
                  href={item.href}
                  className="flex items-center justify-center gap-3 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </div>

          <h1 className="mb-8 text-[42px] font-semibold leading-[1.15] text-white sm:mb-12 sm:text-[48px] lg:text-[60px]">
            {title}
          </h1>

          <p className="max-w-[450px] text-[16px] font-normal leading-[1.4] text-white sm:text-[18px] lg:text-[24px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
