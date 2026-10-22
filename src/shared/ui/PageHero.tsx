import React from "react";
import Link from "next/link";

interface PageHeroProps {
  // ИЗМЕНЕНО: теперь title принимает ReactNode, чтобы можно было передавать HTML-теги (например, <br />)
  title: React.ReactNode;
  description: React.ReactNode;
  bgImage: string;
}

export const PageHero = ({ title, description, bgImage }: PageHeroProps) => {
  return (
    <div
      className="relative w-full min-h-[587px] max-[425px]:min-h-[552px] max-[425px]:max-h-[552px] lg:min-h-[554px] flex flex-col bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/40 lg:hidden pointer-events-none" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#012750]/[0.86] from-[35%] to-transparent to-[50%] max-[425px]:bg-none max-[425px]:bg-[#012750]/[0.50] z-0 pointer-events-none lg:hidden"></div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-[80px] pt-[100px] lg:pt-[120px]">
        <div>
          <div className="flex flex-wrap items-center gap-[16px] text-[18px] max-[425px]:text-[14px] text-white/[0.79] leading-none mb-[36px]">
            <Link href="/" className="hover:text-white transition-colors">
              Главная
            </Link>

            <span className="w-[24px] h-[1px] bg-white/[0.79]"></span>

            <Link href="/about" className="hover:text-white transition-colors">
              О нас
            </Link>

            <span className="w-[24px] h-[1px] bg-white/[0.79]"></span>

            <span>Управление и история</span>
          </div>

          {/* ИЗМЕНЕНО: Выводим проп {title} вместо жестко заданного текста */}
          <h1 className="text-[60px] max-[425px]:text-[48px] font-semibold text-white leading-[1.15] mb-[48px]">
            {title}
          </h1>

          <p className="text-[24px] max-[425px]:text-[18px] text-white font-normal leading-[1.4] max-w-[450px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
