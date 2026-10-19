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
        relative isolate block w-full min-w-0 overflow-hidden
        rounded-[4px] bg-white
        h-[280px]
        sm:h-[390px] sm:rounded-[6px]
        lg:h-[250px] lg:rounded-[6px]
      "
    >
      <div
        className="
          absolute inset-x-0 top-0 h-[150px]
          sm:h-[218px]
          lg:h-[162px]
        "
      >
        <Image
          src={CardImg}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(min-width: 1024px) 414px, 0px"
          className="hidden rounded-t-[4px] object-cover lg:block"
        />

        <Image
          src={CardImgMobile}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(max-width: 639px) 156px, (max-width: 1023px) 350px, 0px"
          className="rounded-t-[10px] object-cover lg:hidden"
        />
      </div>

      <div
        className="
          absolute inset-0
          bg-[linear-gradient(180deg,rgba(75,70,70,0.18)_0%,rgba(15,33,93,0.6)_53%,rgba(8,35,125,0.825)_70%,#00249C_100%)]
        "
      />

      <h2
        className="
          absolute z-10 text-white
          left-[6px] right-[6px] top-[155px]
          text-[14px] font-medium leading-[1.2]
          line-clamp-6
          sm:left-[10px] sm:right-[10px] sm:top-[222px]
          sm:text-[16px] sm:font-bold sm:leading-[1.2]
          sm:line-clamp-3
          lg:left-[10px] lg:right-[10px] lg:top-[172px]
          lg:text-[12px] lg:leading-[1.2]
          lg:line-clamp-2
        "
      >
        {title}
      </h2>

      <p
        className="
          absolute z-10 hidden text-white/70
          sm:left-[10px] sm:right-[10px] sm:top-[290px]
          sm:block sm:text-[16px] sm:font-normal sm:leading-[1.4]
          sm:line-clamp-4
          lg:left-[10px] lg:right-[10px] lg:top-[208px]
          lg:text-[10px] lg:leading-[1.4]
          lg:line-clamp-2
        "
      >
        {description}
      </p>
    </Link>
  );
}

export default function Card() {
  return (
    <main className="flex min-h-screen w-full justify-center px-3 pt-[60px] pb-[60px] sm:px-5 sm:pt-[60px] sm:pb-[60px] lg:pt-[100px] lg:pb-[100px]">
      <section className="hidden w-full lg:block">
        <div className="mx-auto grid w-full max-w-[1282px] grid-cols-3 gap-5">
          {desktopNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>

      <section className="hidden w-full sm:block lg:hidden">
        <div className="mx-auto grid w-full max-w-[716px] grid-cols-2 gap-4">
          {adaptiveNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>

      <section className="w-full sm:hidden">
        <div className="mx-auto grid w-full max-w-[324px] grid-cols-2 gap-3">
          {adaptiveNews.map((item) => (
            <NewsCard key={item.id} id={item.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
