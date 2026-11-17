"use client";

import { FC } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { BASE_URL } from "@/shared/constants/baseUrl";

export interface HistoryEventProps {
  id?: number;
  year: number | string;
  title: string;
  description: string;
  image: string | null;
  order?: number;
}

interface HistoryEventsSectionProps {
  title?: string;
  events?: HistoryEventProps[];
}

const getImageUrl = (img?: string | null) => {
  if (!img) return "/Фон.png";
  return img.startsWith("http")
    ? img
    : `${(BASE_URL || "").replace(/\/$/, "")}${img}`;
};

export const HistoryEventsSection: FC<HistoryEventsSectionProps> = ({
  title,
  events = [],
}) => {
  const t = useTranslations("Management");
  return (
    <section>
      <div className="mb-[40px] lg:mb-[60px]">
        <h2 className="text-[32px] sm:text-[48px] font-semibold text-custom-primary leading-none tracking-tight">
          {title ?? t("history")}
        </h2>
        <div className="w-[57px] h-[2px] bg-custom-secondary mt-[12px]"></div>
      </div>

      <div className="relative flex flex-col w-full">
        <div className="absolute left-[6.5px] top-0 bottom-0 w-[3px] bg-custom-secondary z-0" />

        {events.map((item, index) => (
          <div
            key={item.id ?? item.year}
            className="flex w-full relative pb-[32px] lg:pb-[40px]"
          >
            <div className="w-[16px] shrink-0 mr-0 lg:mr-[88px] pt-[6px] sm:pt-[8px]">
              <div className="w-[16px] h-[16px] rounded-full bg-custom-secondary relative z-10" />
            </div>

            <div className="flex-1 flex flex-col pt-[2px] sm:pt-[4px] ml-[16px] sm:ml-[48px] lg:ml-0">
              <div className="flex flex-row w-full items-start justify-between gap-4 lg:gap-8 xl:gap-0">
                <div className="shrink-0 text-[22px] sm:text-[28px] lg:text-[36px] font-semibold text-custom-primary leading-none xl:mr-[86px]">
                  {item.year}
                </div>

                <div className="flex-1 min-w-0 flex flex-col xl:w-[599px] xl:flex-none">
                  <h3 className="text-[18px] sm:text-[22px] lg:text-[28px] font-semibold text-custom-primary leading-[1.2] mb-[6px] sm:mb-[10px] lg:mb-[16px]">
                    {item.title}
                  </h3>

                  <p className="text-[14px] sm:text-[16px] lg:text-[20px] xl:text-[24px] font-medium text-custom-blue2 leading-[1.3]">
                    {item.description}
                  </p>
                </div>

                <div className="hidden md:block w-[180px] lg:w-[260px] xl:w-[372px] h-[120px] lg:h-[160px] xl:h-[146px] shrink-0 rounded-[12px] xl:rounded-[15px] overflow-hidden relative ml-auto">
                  <Image
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    fill
                    className={`object-cover ${index < 2 ? "grayscale" : ""}`}
                  />
                </div>
              </div>

              {index !== events.length - 1 && (
                <div className="w-full h-[1px] bg-custom-secondary mt-[24px] lg:mt-[30px]" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
