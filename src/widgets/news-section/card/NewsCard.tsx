import Image from "next/image";
import Link from "next/link";

import CardImg from "../img/card.png";
import CardImgMobile from "../img/news-card.png";

const title =
  "ОАО «Учкун» подготовило на 10 тысяч больше государственных документов выпускников, чем в прошлом году";

const description =
  "В 2026 году ОАО «Учкун» по договору с Министерством образования обеспечило выпускников государственными документами.";

const desktopNews = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
}));

const adaptiveNews = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
}));

function NewsCard({ id }: { id: number }) {
  return (
    <Link
      href={`/news/${id}`}
      aria-label={title}
      className="
  relative isolate block w-full min-w-0
  h-[280px] overflow-hidden rounded-[4px] bg-white

  min-[501px]:h-[clamp(320px,58vw,390px)]
  sm:rounded-[6px]

  lg:h-[250px]
"
    >
      {/* Изображение */}
      <div
        className="
          absolute inset-x-0 top-0 h-[53.57%]
          sm:h-[55.9%]
          lg:h-[64.8%]
        "
      >
        <Image
          src={CardImg}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw"
          className="hidden rounded-t-[4px] object-cover lg:block"
        />

        <Image
          src={CardImgMobile}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 0px"
          className="rounded-t-[10px] object-cover lg:hidden"
        />
      </div>

      {/* Градиент */}
      <div
        className="
          absolute inset-0 z-[1]
          rounded-[inherit]
          bg-[linear-gradient(180deg,rgba(75,70,70,0.18)_0%,rgba(15,33,93,0.6)_53%,rgba(8,35,125,0.825)_70%,#00249C_100%)]
        "
      />

      <h2
        className="
    absolute z-10 overflow-hidden text-white
    left-[2.86%] right-[2.86%] top-[56.92%]
    text-[clamp(11px,1.8vw,14px)]
    font-bold leading-[1.2] line-clamp-3

    max-[500px]:left-[3.85%]
    max-[500px]:right-[3.85%]
    max-[500px]:top-[55.36%]
    max-[500px]:text-[14px]
    max-[500px]:font-medium
    max-[500px]:line-clamp-6

    lg:left-[2.42%] lg:right-[2.42%]
    lg:top-[68.8%] lg:text-[12px]
    lg:line-clamp-2
  "
      >
        {title}
      </h2>

      <p
        className="
    absolute z-10 hidden overflow-hidden text-white/70
    left-[2.86%] right-[2.86%] top-[74.36%]
    h-[20%] text-[clamp(10px,1.5vw,13px)]
    font-normal leading-[1.3] line-clamp-3

    min-[501px]:max-[1023px]:block

    lg:left-[2.42%] lg:right-[2.42%]
    lg:top-[83.2%] lg:h-[12%]
    lg:text-[10px] lg:line-clamp-2
  "
      >
        {description}
      </p>
    </Link>
  );
}

export default function Card() {
  return (
    <main className="flex min-h-screen w-full justify-center px-[4%] py-[60px] sm:px-[3%] sm:py-[60px] lg:px-[5.55%] lg:py-[100px]">
      {/* ПК: от 1024px — 3 колонки */}
      <section className="hidden w-full lg:block">
        <div className="mx-auto grid w-full max-w-[1282px] grid-cols-3 gap-5">
          {desktopNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>

      {/* Планшет: 501–1023px — 2 колонки */}
      <section className="hidden w-full min-[501px]:block lg:hidden">
        <div className="mx-auto grid w-full max-w-[716px] grid-cols-2 gap-x-4 gap-y-4">
          {adaptiveNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>

      {/* Телефон: до 500px — 2 колонки */}
      <section className="w-full min-[501px]:hidden">
        <div className="mx-auto grid w-full max-w-[324px] grid-cols-2 gap-x-3 gap-y-3">
          {adaptiveNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
