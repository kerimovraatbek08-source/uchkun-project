
"use client";

import Image from "next/image";
import Link from "next/link";

import CardImg from "../img/card.png";
import CardImgMobile from "../img/news-card.png";

import { useNews } from "@/app/(pages)/news/model/useNews";

function NewsCard({
  id,
  title,
  description,
}: {
  id: number;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={`/news/${id}`}
      aria-label={title}
      className="
        relative isolate block w-full min-w-0
        aspect-[414/250] overflow-hidden
        rounded-[6px] bg-white
      "
    >
      <div className="absolute inset-x-0 top-0 h-[64.8%]">
        <Image
          src={CardImg}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="hidden rounded-t-[4px] object-cover lg:block"
        />

        <Image
          src={CardImgMobile}
          alt={title}
          fill
          sizes="(max-width: 1023px) 100vw, 0px"
          className="rounded-t-[4px] object-cover lg:hidden"
        />
      </div>

      <div
        className="
          absolute inset-0 z-[1] rounded-[6px]
          bg-[linear-gradient(180deg,rgba(75,70,70,0.18)_36.54%,rgba(15,33,93,0.65)_63.91%,rgba(8,35,125,0.825)_70.65%,#00249C_100%)]
        "
      />

      <h2
        className="
          absolute z-10
          left-[2.42%] right-[2.42%] top-[68.8%]
          overflow-hidden
          font-['Inter'] font-bold
          text-[clamp(10px,0.84vw,12px)]
          leading-[120%] text-white
          line-clamp-2
        "
      >
        {title}
      </h2>

      <p
        className="
          absolute z-10
          left-[2.42%] right-[2.42%] top-[83.2%]
          h-[13%] overflow-hidden
          font-['Inter'] font-normal
          text-[clamp(9px,0.7vw,10px)]
          leading-[140%] text-white
          line-clamp-2
        "
      >
        {description}
      </p>
    </Link>
  );
}

export default function Card() {
  const { data } = useNews();

  const news = data?.results ?? [];

  const desktopNews = Array.from({ length: 9 }, (_, index) => ({
    item: news[index % news.length],
    index,
  })).filter(({ item }) => item);

  return (
    <main className="w-full px-[4%] py-[60px] sm:px-[3%] sm:py-[60px] lg:px-[5.55%] lg:py-[100px]">
      <section className="mx-auto w-full max-w-[1282px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {desktopNews.map(({ item, index }) => (
            <div
              key={index}
              className={index >= 6 ? "hidden lg:block" : ""}
            >
              <NewsCard
                id={index + 1}
                title={item.title}
                description={item.short_description}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
