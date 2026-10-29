import Image from "next/image";
import Link from "next/link";

import CardImage from "../../img/card.png";
import CardImageMobile from "../../img/news-card.png";

interface NewsCardProps {
  id: number;
}

export default function NewsCard({ id }: NewsCardProps) {
  return (
    <Link
      href={`/news/${id}`}
      aria-label="ОАО «Учкун» подготовило на 10 тысяч больше государственных документов выпускников"
      className="
        relative isolate block h-[280px] w-full min-w-0
        overflow-hidden rounded-[6px] bg-white
        sm:h-[390px]
        lg:h-[250px]
      "
    >
      {/* Изображение */}
      <div
        className="
          absolute inset-x-0 top-0 h-[150px]
          sm:h-[218px]
          lg:h-[162px]
        "
      >
        <Image
          src={CardImage}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(min-width: 1200px) 414px, 0px"
          className="hidden rounded-t-[4px] object-cover lg:block"
        />

        <Image
          src={CardImageMobile}
          alt="Новости ОАО «Учкун»"
          fill
          sizes="(max-width: 639px) 156px, (max-width: 1199px) 350px, 0px"
          className="rounded-t-[10px] object-cover lg:hidden"
        />
      </div>

      <div
        className="
          absolute inset-0 z-[1] rounded-[6px]
          bg-[linear-gradient(180deg,rgba(75,70,70,0.18)_38.44%,rgba(15,33,93,0.6)_53.34%,rgba(8,35,125,0.825)_61.77%,#00249C_100%)]
          lg:bg-[linear-gradient(180deg,rgba(75,70,70,0.18)_36.54%,rgba(15,33,93,0.65)_63.91%,rgba(8,35,125,0.825)_70.65%,#00249C_100%)]
        "
      />

      <h2
        className="
          absolute left-[6px] right-[6px] top-[155px] z-10
          line-clamp-6 text-[14px] font-medium leading-[1.2] text-white

          sm:left-[10px] sm:right-[10px] sm:top-[222px]
          sm:line-clamp-3 sm:text-[16px] sm:font-bold

          lg:top-[172px] lg:line-clamp-2
          lg:text-[12px]
        "
      >
        ОАО «Учкун» подготовило на 10 тысяч больше государственных документов
        выпускников, чем в прошлом году
      </h2>

      <p
        className="
          absolute left-[10px] right-[10px] top-[290px] z-10
          hidden line-clamp-4 text-[16px] font-normal
          leading-[1.4] text-white/70

          sm:block

          lg:top-[208px] lg:line-clamp-2 lg:text-[10px]
        "
      >
        В 2026 году ОАО «Учкун» по договору с Министерством образования
        обеспечило выпускников государственными документами.
      </p>
    </Link>
  );
}
