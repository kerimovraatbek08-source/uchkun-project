import React from "react";
import Link from "next/link";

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

export const PageHero = ({ title, description, bgImage, breadcrumbs }: PageHeroProps) => {
  return (
    <div
      className="relative w-full min-h-[552px] sm:min-h-[587px] lg:min-h-[554px] flex flex-col bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      <div 
        className="
          absolute inset-0 z-0 pointer-events-none 
          bg-gradient-to-r 
          from-[#012750]/95 via-[#012750]/60 to-transparent 
          lg:from-[#012750]/90 lg:via-[#012750]/40 lg:to-transparent
        " 
      />

      <div className="relative z-10 container pt-[100px] lg:pt-[120px]">
        <div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[14px] sm:text-[18px] text-white/[0.79] leading-none mb-6 sm:mb-9">
            <Link href="/" className="hover:text-white transition-colors">
              Главная
            </Link>

            {breadcrumbs.map((item, index) => (
              <React.Fragment key={index}>
                <div className="w-[24px] h-[1px] bg-[#D9D9D9]"></div>
                <Link href={item.href} className="hover:text-white transition-colors flex justify-center items-center gap-3">
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </div>

          <h1 className="text-[42px] sm:text-[48px] lg:text-[60px] font-semibold text-white leading-[1.15] mb-8 sm:mb-12">
            {title}
          </h1>

          <p className="text-[16px] sm:text-[18px] lg:text-[24px] text-white font-normal leading-[1.4] max-w-[450px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};