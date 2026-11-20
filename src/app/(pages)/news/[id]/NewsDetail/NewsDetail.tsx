"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import detailFallback from "../../img/detail.png";

import { NewsCard } from "@/widgets/news-section/card/NewsCard";
import { useNews, useNewsDetail } from "../../model/useNews";
import type { NewsDetail as NewsDetailData } from "../../api/fetchNews";

type NewsTextField = "title" | "short_description" | "description";

function getLocalizedText(
  news: NewsDetailData,
  field: NewsTextField,
  locale: string,
) {
  const translated = news[`${field}_${locale}` as keyof NewsDetailData];
  return typeof translated === "string" && translated.trim()
    ? translated
    : news[field];
}

export function NewsDetail() {
  const params = useParams<{ id: string }>();
  const locale = useLocale();
  const t = useTranslations("NewsDetail");
  const newsId = Number(params.id);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const {
    data: news,
    isLoading,
    isError,
  } = useNewsDetail(Number.isInteger(newsId) && newsId > 0 ? newsId : 0);
  const { data: newsList } = useNews();

  if (!Number.isInteger(newsId) || newsId < 1) {
    return <p className="mx-auto max-w-[846px] px-4 py-16">{t("notFound")}</p>;
  }

  if (isLoading) {
    return <p className="mx-auto max-w-[846px] px-4 py-16">{t("loading")}</p>;
  }

  if (isError || !news) {
    return <p className="mx-auto max-w-[846px] px-4 py-16">{t("notFound")}</p>;
  }

  const title = getLocalizedText(news, "title", locale);
  const shortDescription = getLocalizedText(
    news,
    "short_description",
    locale,
  );
  const description = getLocalizedText(news, "description", locale);
  const relatedNews = (newsList?.results ?? [])
    .filter((item) => item.id !== news.id)
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-7 sm:px-6 lg:px-0 lg:pt-[112px]">
      <article className="mx-auto w-full max-w-[846px]">
        <h1 className="mb-4 text-[16px] font-bold leading-[1.2] text-black sm:text-[24px]">
          {title}
        </h1>

        {news.image && (
          <div className="relative mx-auto mb-4 aspect-[328/196] w-full overflow-hidden sm:aspect-[720/340] lg:aspect-[846/340]">
            <Image
              src={failedImage === news.image ? detailFallback : news.image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 846px, (min-width: 640px) 720px, 100vw"
              onError={() => setFailedImage(news.image)}
              className="object-cover"
            />
          </div>
        )}

        <time
          dateTime={news.created_at}
          className="mb-4 block text-[13px] text-[#747474] sm:text-[15px]"
        >
          {new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
            new Date(`${news.created_at}T00:00:00`),
          )}
        </time>

        <p className="mb-4 whitespace-pre-line text-[14px] font-medium leading-[1.45] text-black sm:text-[18px]">
          {shortDescription}
        </p>
        <div className="whitespace-pre-line text-[14px] leading-[1.5] text-black sm:text-[18px]">
          {description}
        </div>
      </article>

      {relatedNews.length > 0 && (
        <section className="mx-auto mt-12 w-full max-w-[1282px] sm:mt-16">
          <h2 className="mb-5 text-center text-[16px] font-semibold leading-[1.2] text-black sm:text-[24px]">
            {t("related")}
          </h2>
          <div className="mx-auto grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedNews.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
