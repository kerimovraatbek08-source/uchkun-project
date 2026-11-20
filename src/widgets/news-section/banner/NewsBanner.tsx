"use client";
import type { FC } from "react";
import BannerImg from "../img/banner.png";
import Image from "next/image";
import { useState } from "react";
import { useNewsBanner } from "@/app/(pages)/news/model/useNews";
import { useTranslations } from "next-intl";

const NewsBanner: FC = () => {
  const { data } = useNewsBanner();
  const t = useTranslations("News");
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative mt-0 h-65 w-full overflow-hidden bg-[#B1B1B1] sm:h-83 lg:h-107">
      <Image
        src={data?.image && !imageFailed ? data.image : BannerImg}
        alt={t("imageAlt")}
        fill
        sizes="100vw"
        onError={() => setImageFailed(true)}
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center sm:gap-5 sm:px-8 lg:px-10">
        <h1 className="w-full max-w-[1120px] text-2xl leading-[1.2] font-bold text-white sm:text-[40px] lg:text-[64px]">
          {data?.title ?? t("title")}
        </h1>

        <p className="w-full max-w-[1120px] text-sm leading-[1.2] text-white sm:max-w-[664px] sm:text-base lg:text-2xl">
          {data?.description || t("bannerDescription")}
        </p>
      </div>
    </section>
  );
};

export default NewsBanner;
