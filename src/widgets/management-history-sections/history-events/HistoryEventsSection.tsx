import { FC } from "react";
import Image from "next/image";

const historyEvents = [
  {
    year: "1950",
    title: "Основание предприятия",
    desc: (
      <>
        Было основано предприятие, заложившее основу
        <br className="hidden lg:block" /> для дальнейшего развития отрасли
      </>
    ),
    img: "/Фон.png",
  },
  {
    year: "1978",
    title: "Запуск нового производства",
    desc: (
      <>
        Введена в эксплуатацию первая очередь
        <br className="hidden lg:block" /> нового производственного комплекса
      </>
    ),
    img: "/Фон.png",
  },
  {
    year: "2005",
    title: "Модернизация предприятия",
    desc: (
      <>
        Проведена масштабная модернизация,
        <br className="hidden lg:block" /> что позволило увеличить объемы
        производства
      </>
    ),
    img: "/Фон.png",
  },
  {
    year: "2025",
    title: "Новый этап развития",
    desc: (
      <>
        Запуск инновационных линий и выход на новые
        <br className="hidden lg:block" /> рынки сбыта. Укрепление позиций на
        меж
        <br className="hidden lg:block" /> уровне
      </>
    ),
    img: "/Фон.png",
  },
];

export const HistoryEventsSection: FC = () => {
  return (
    <section>
      <div className="mb-[40px] lg:mb-[60px]">
        <h2 className="text-[32px] sm:text-[48px] font-semibold text-custom-primary leading-none tracking-tight">
          История
        </h2>
        <div className="w-[57px] h-[2px] bg-custom-secondary mt-[12px]"></div>
      </div>

      <div className="relative flex flex-col w-full">
        <div className="absolute left-[6.5px] top-0 bottom-0 w-[3px] bg-custom-secondary z-0" />

        {historyEvents.map((item, index) => (
          <div
            key={item.year}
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
                    {item.desc}
                  </p>
                </div>

                <div className="hidden md:block w-[180px] lg:w-[260px] xl:w-[372px] h-[120px] lg:h-[160px] xl:h-[146px] shrink-0 rounded-[12px] xl:rounded-[15px] overflow-hidden relative ml-auto">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className={`object-cover ${index < 2 ? "grayscale" : ""}`}
                  />
                </div>
              </div>

              {index !== historyEvents.length - 1 && (
                <div className="w-full h-[1px] bg-custom-secondary mt-[24px] lg:mt-[30px]" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
