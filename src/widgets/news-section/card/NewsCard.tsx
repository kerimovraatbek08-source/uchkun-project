"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";

import fallbackImage from "../img/card.png";
import type { News as NewsItem } from "@/app/(pages)/news/api/fetchNews";
import { useNews } from "@/app/(pages)/news/model/useNews";

export function NewsCard({ item }: { item: NewsItem["results"][number] }) {
  const t = useTranslations("News");
  const [imageFailed, setImageFailed] = useState(false);
  const image = item.image && !imageFailed ? item.image : fallbackImage;

  return (
    <Link
      href={`/news/${item.id}`}
      aria-label={item.title}
      className="relative isolate block aspect-[510/310] min-h-[250px] w-full overflow-hidden rounded-[4px] bg-[#00249c] text-white shadow-sm transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00249c]"
    >
      <div className="absolute inset-x-0 top-0 h-[74%]">
        <Image
          src={image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          onError={() => setImageFailed(true)}
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_34%,rgba(0,36,156,.08)_44%,rgba(0,36,156,.45)_60%,rgba(0,36,156,.88)_76%,#00249c_88%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 backdrop-blur-[4px] [mask-image:linear-gradient(to_bottom,transparent_43%,black_67%,black_100%)]"
      />
      <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-[14px]">
        <h2 className="line-clamp-2 text-[14px] leading-[1.2] font-bold sm:text-[16px]">
          {item.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-[12px] leading-[1.35] text-white/90 sm:text-[13px]">
          {item.short_description}
        </p>
        <span className="sr-only">{t("openArticle")}</span>
      </div>
    </Link>
  );
}

export default function NewsCards() {
  const { data, isLoading, isError } = useNews();
  const t = useTranslations("News");

  if (isLoading) {
    return <p className="px-4 py-12 text-center text-[#00249c]">{t("loading")}</p>;
  }

  if (isError || !data) {
    return <p className="px-4 py-12 text-center text-[#00249c]">{t("loadError")}</p>;
  }

  return (
    <main className="w-full flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-[5.55%] lg:py-20">
      <section aria-label={t("title")} className="mx-auto w-full max-w-[1282px]">
        {data.results.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.results.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        ) : (
          <p className="py-10 text-center text-[#747474]">{t("empty")}</p>
        )}
      </section>
    </main>
  );
}
