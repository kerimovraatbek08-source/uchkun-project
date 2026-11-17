
"use client";

import Image from "next/image";
import { useParams } from "next/navigation";

import NewsCard from "../NewsCard/NewsCard";
import NewsImage from "../../img/detail.png";

import { useNews } from "../../model/useNews";

export function NewsDetail() {
  const params = useParams();
  const index = Number(params.id) - 1;

  const { data: newsData } = useNews();

  const news = newsData?.results ?? [];

  const currentNews =
    news.length > 0 && index >= 0
      ? news[index % news.length]
      : undefined;

 
const otherNews = Array.from({ length: 3 }, (_, itemIndex) => {
  const newsIndex = (index + itemIndex + 1) % news.length;

  return {
    ...news[newsIndex],
    pageIndex: newsIndex + 1,
  };
}).filter((item) => item);


  if (!currentNews) {
    return null;
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-7 sm:px-6 lg:px-0 lg:pt-[112px]">
      <article className="mx-auto w-full max-w-[846px]">
        <h1 className="mb-4 text-[16px] font-bold leading-[1.2] text-black sm:text-[24px]">
          {currentNews.title}
        </h1>

        <div className="relative mx-auto mb-4 aspect-[328/196] w-full overflow-hidden sm:aspect-[720/340] lg:aspect-[846/340]">
          <Image
            src={NewsImage}
            alt="Новости ОАО «Учкун»"
            fill
            priority
            sizes="(max-width: 639px) 328px, (max-width: 1023px) 720px, 846px"
            className="object-cover"
          />
        </div>

        <div className="whitespace-pre-line text-[14px] leading-[1.2] text-black sm:text-[18px]">
          {currentNews.short_description}
        </div>
      </article>

      <section className="mx-auto mt-12 w-full max-w-[1282px] sm:mt-16">
        <h2 className="mb-5 text-center text-[16px] font-semibold leading-[1.2] text-black sm:text-[24px]">
          Другие новости
        </h2>

       
<div className="mx-auto grid w-full grid-cols-2 gap-3 sm:gap-4 min-[1200px]:grid-cols-3">
  {otherNews.map((item, index) => (
    <div key={`${item.id}-${index}`} className="min-w-0">
      <NewsCard
        id={item.pageIndex}
        title={item.title}
        short_description={item.short_description}
      />
    </div>
  ))}
</div>

      </section>
    </main>
  );
}
