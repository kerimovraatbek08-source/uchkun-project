"use client";
import { useTranslations } from 'next-intl';

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroFeatures } from "@/entities/home/model/data";
import type { HomeBanner } from "@/shared/api/fetchHome";

const heroFeatureKeys = [
  ["reliability", "reliabilityText"],
  ["experience", "experienceText"],
  ["responsibility", "responsibilityText"],
] as const;

const heroImages = [
  "ce9aa.png",
  "f4f74.png",
  "a30a3.png",
  "19bf5.png",
  "0983d.png",
] as const;

type HeroProps = { banners?: HomeBanner[] };

export function Hero({ banners }: HeroProps) {
  const t = useTranslations("Hero");
  const fallbackFeatures = heroFeatures.map((feature, index) => ({
    ...feature,
    name: t(heroFeatureKeys[index][0]),
    text: t(heroFeatureKeys[index][1]),
  }));
  const [activeImage, setActiveImage] = useState(0);
  const activeBanners = banners?.filter((banner) => banner.is_active).sort((a, b) => a.order - b.order);
  const hasBanners = Boolean(activeBanners?.length);
  const slidesCount = hasBanners ? activeBanners!.length : heroImages.length;
  const currentSlide = activeImage % slidesCount;
  const activeBanner = hasBanners ? activeBanners![currentSlide] : undefined;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % slidesCount);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slidesCount]);

  return (
    <section
      className="min-h-[874px] bg-cover bg-center text-white transition-[background-image] duration-700 max-[1050px]:min-h-[548px] max-[600px]:min-h-[302px]"
      style={{
        backgroundImage: `linear-gradient(90deg, #011b37 0%, transparent 100%), url('${activeBanner?.image ?? `/figma/${heroImages[currentSlide]}`}')`,
      }}
    >
      <div className="relative mx-auto min-h-[874px] max-w-[1440px] px-[80px] pb-[44px] pt-[280px] max-[1050px]:min-h-[548px] max-[1050px]:px-[24px] max-[1050px]:pb-[30px] max-[1050px]:pt-[98px] max-[600px]:min-h-[302px] max-[600px]:px-[16px] max-[600px]:pt-[83px]">
        <div
          className="pointer-events-none absolute right-[30px] top-[121px] hidden h-[151px] w-[100px] max-[600px]:block"
          aria-hidden="true"
        >
          <div className="absolute left-0 top-0 h-[108px] w-[76px] -rotate-[3deg] rounded-[12px] bg-[#083357] pt-[74px] text-center font-serif text-[12px] text-[#e0c775]">
            {t("passport")}
          </div>
          <div className="absolute right-[-20px] top-[82px] flex h-[62px] w-[102px] rotate-[5deg] items-start gap-[4px] rounded-[10px] bg-white p-[6px] text-[#093054]">
            <b className="text-[20px]">ID</b>
            <span className="text-[7px] font-semibold leading-[1.1]">
              {t("identityCard")}
            </span>
            <small className="absolute bottom-[8px] left-[5px] text-[6px] text-[#617a8c]">
              {t("republic")}
            </small>
          </div>
        </div>
        <h1 className="relative z-[1] max-w-[835px] text-[48px] leading-[1.2] font-bold max-[1050px]:max-w-[529px] max-[1050px]:text-[36px] max-[600px]:max-w-[328px] max-[600px]:text-[20px]">
          {activeBanner?.title ?? t("fallbackTitle")}
        </h1>
        <p className="relative z-[1] mt-[34px] max-w-[726px] text-[32px] leading-[1.2] max-[1050px]:mt-[20px] max-[1050px]:max-w-[450px] max-[1050px]:text-[24px] max-[600px]:hidden">
          {activeBanner?.subtitle ?? t("fallbackSubtitle")}
        </p>
        <p className="relative z-[1] mt-[18px] hidden max-w-[225px] text-[12px] leading-normal max-[600px]:block">
          {activeBanner?.subtitle ?? t("fallbackMobileSubtitle")}
        </p>
        <Link
          href={activeBanner?.button_url ?? "/enterprise"}
          className="mt-[86px] flex h-[46px] w-[236px] items-center justify-center rounded-[49px] bg-[#cb9a42] font-semibold max-[1050px]:mt-[35px] max-[600px]:hidden"
        >
         {activeBanner?.button_text ?? t("button")}
        </Link>
        <div className="mt-[83px] flex w-full max-w-[956px] justify-between gap-[20px] rounded-[20px] border border-[#cb9a42] bg-[#0a2139] p-[25px] max-[1050px]:mt-[35px] max-[1050px]:p-[15px] max-[600px]:hidden">
          {fallbackFeatures.map((item) => (
            <div
              className="flex items-center gap-[12px] text-[16px] leading-[1.2] max-[1050px]:text-[12px]"
              key={item.name}
            >
              <img
                src={`/figma/${item.icon}`}
                width={48}
                height={48}
                alt=""
                className="max-[1050px]:h-[36px] max-[1050px]:w-[36px]"
              />
              <div className="max-w-[194px]">
                <strong className="block">{item.name}</strong>
                <span className="mt-[4px] block text-[#f6f6f6]/60">
                  {item.text}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div
          className="absolute bottom-[14px] left-1/2 flex h-[32px] w-[224px] -translate-x-1/2 items-center justify-between max-[600px]:hidden"
          role="tablist"
          aria-label={t("slidesLabel")}
        >
          {Array.from({ length: slidesCount }, (_, index) => (
            <button
              key={hasBanners ? `${activeBanners![index].title}-${index}` : heroImages[index]}
              type="button"
              role="tab"
              aria-label={t("showSlide", { number: index + 1 })}
              aria-selected={currentSlide === index}
              onClick={() => setActiveImage(index)}
              className={`h-[32px] w-[32px] rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${currentSlide === index ? "border-2 border-white bg-[#111827]" : "bg-[#d9d9d9]"}`}
            />
          ))}
        </div>
        <div
          className="absolute right-[80px] bottom-[44px] grid h-[60px] w-[60px] place-items-center rounded-full bg-[#00249c] max-[1050px]:right-[24px] max-[1050px]:bottom-[24px] max-[1050px]:h-[50px] max-[1050px]:w-[50px] max-[600px]:right-[10px] max-[600px]:bottom-[-398px] max-[600px]:z-[2]"
          aria-hidden="true"
        >
          <img
            src="/figma/529d1.svg"
            width={24}
            height={24}
            alt=""
            className="max-[1050px]:h-[20px] max-[1050px]:w-[20px]"
          />
        </div>
      </div>
    </section>
  );
}
