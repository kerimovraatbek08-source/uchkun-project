"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("Errors");
  return (
    <div className="mt-[90px] relative w-full flex items-center justify-center bg-[#F4F6F9] overflow-hidden min-h-[calc(100vh-140px)] lg:min-h-[calc(100vh)]  ">
      <div
        className="absolute inset-0 z-0 bg-[#3C50A6] 
             [clip-path:polygon(0_0,0%_0,120%_100%,0%_100%)] 
             md:[clip-path:polygon(0_0,0%_0,95%_100%,0%_100%)]"
      />

      <div className="container relative z-10 flex flex-row items-center justify-between w-full">
        <div className="flex flex-col w-[55%] md:w-[50%] justify-center pr-2 md:pr-4 translate-y-[50px]">
          <h1 className="text-[clamp(80px,13vw,250px)] font-bold leading-[0.85] tracking-tight mb-2 md:mb-6">
            <span className="text-white">4</span>
            <span className="text-[#0A0A0A]">04</span>
          </h1>

          <h2 className="text-[clamp(16px,3.5vw,44px)] font-bold text-white leading-tight mb-3 md:mb-6">
            {t("notFoundTitle")}
          </h2>

          <p className="text-[clamp(12px,1.8vw,36px)] text-white/90 font-light leading-[1.3] md:leading-[1.5] max-w-[95%] lg:max-w-[85%]">
            {t("notFoundDescription")}
          </p>

          <Link
            href="/"
            className="group flex items-center gap-2 sm:gap-4 bg-white rounded-[8px] mt-6 md:mt-10 lg:mt-12 w-fit hover:bg-gray-100 transition-colors shadow-lg md:shadow-none
                       px-[clamp(16px,3vw,50px)] py-[clamp(10px,1.5vw,20px)]"
          >
            <span className="text-custom-blue2 font-medium text-[clamp(12px,1.5vw,18px)]">
              {t("homeButton")}
            </span>
            <svg
              className="w-[clamp(20px,3vw,64px)] h-[clamp(20px,3vw,64px)] text-[#196BAD] transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>

        <div className="relative w-[45%] md:w-[50%] flex items-center justify-end md:justify-center">
          <div className="relative w-full aspect-[4/3] max-w-[clamp(150px,40vw,700px)]">
            <Image
              src="/книха.png"
              alt={t("bookAlt")}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
