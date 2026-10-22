import Image from "next/image";
import { PageHero } from "@/shared/ui/PageHero";
import { PersonCard } from "@/shared/ui/PersonCard";

const boardOfDirectors = [
  {
    id: 1,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 2,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 3,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 4,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
];

const managementTeam = [
  {
    id: 1,
    name: "Федор Антон Владимирович",
    role: "финансовый директор",
    image: "/Директор.png",
  },
  {
    id: 2,
    name: "Федор Антон Владимирович",
    role: "финансовый директор",
    image: "/Директор.png",
  },
  {
    id: 3,
    name: "Федор Антон Владимирович",
    role: "финансовый директор",
    image: "/Директор.png",
  },
  {
    id: 4,
    name: "Федор Антон Владимирович",
    role: "финансовый директор",
    image: "/Директор.png",
  },
];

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

export default function ManagementHistoryPage() {
  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={
          <>
            Управление и <br /> история
          </>
        }
        description={
          <>
            Надежный партнер в сфере
            <br />
            промышленного производства и
            <br />
            инновационых решений
          </>
        }
        bgImage="/Фон.png"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[80px] mt-[60px] md:mt-[40px] space-y-[60px] lg:space-y-[80px]">
        <section>
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 className="text-[48px] max-[425px]:text-[36px] font-semibold text-[#00249C] leading-[1.1] tracking-tight">
                Совет <br className="hidden max-md:inline" /> директоров
              </h2>

              <div className="w-[57px] h-[2px] bg-[#CB9A42] mt-[12px] md:mt-[16px] mb-[30px] md:mb-[40px]"></div>
            </div>

            <a
              href="/board-of-directors"
              className="group flex items-center gap-[10px] text-[28px] md:text-[24px] max-[425px]:text-[24px] font-semibold text-[#00249C] leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
            >
              Весь <br className="hidden max-[425px]:inline" />
              состав
              <svg
                className="w-[33px] h-[33px] max-[425px]:w-[25px] max-[425px]:h-[25px] transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {boardOfDirectors.map((person, index) => (
              <div
                key={person.id}
                className={`${index === 1 ? "max-[425px]:hidden" : ""} ${index >= 2 ? "hidden lg:block" : ""}`}
              >
                <PersonCard
                  name={person.name}
                  role={person.role}
                  imageUrl={person.image}
                />
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 className="text-[48px] max-[425px]:text-[36px] font-semibold text-[#00249C] leading-[1.1] tracking-tight">
                <span className="max-[425px]:hidden">
                  Руководящий <br className="hidden max-md:inline" /> состав
                </span>
                <span className="hidden max-[425px]:inline">Рук состав</span>
              </h2>
              <div className="w-[57px] h-[2px] bg-[#CB9A42] mt-[12px] md:mt-[16px] mb-[30px] md:mb-[40px]"></div>
            </div>

            <a
              href="/management-team"
              className="group flex items-center gap-[10px] text-[28px] md:text-[24px] max-[425px]:text-[24px] font-semibold text-[#00249C] leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
            >
              Весь <br className="hidden max-[425px]:inline" />
              состав
              <svg
                className="w-[33px] h-[33px] max-[425px]:w-[25px] max-[425px]:h-[25px] transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {managementTeam.map((person, index) => (
              <div
                key={person.id}
                className={`${index === 1 ? "max-[425px]:hidden" : ""} ${index >= 2 ? "hidden lg:block" : ""}`}
              >
                <PersonCard
                  name={person.name}
                  role={person.role}
                  imageUrl={person.image}
                />
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-[40px] lg:mb-[60px]">
            <h2 className="text-[36px] md:text-[48px] font-semibold text-[#00249C] leading-none tracking-tight">
              История
            </h2>
            <div className="w-[57px] h-[2px] bg-[#CB9A42] mt-[12px]"></div>
          </div>

          <div className="relative flex flex-col w-full">
            <div className="absolute left-[6.5px] top-0 bottom-0 w-[3px] bg-[#CB9A42] z-0" />

            {historyEvents.map((item, index) => (
              <div
                key={item.year}
                className="flex w-full relative pb-[32px] lg:pb-[40px]"
              >
                <div className="w-[16px] shrink-0 mr-0 lg:mr-[88px] pt-[8px]">
                  <div className="w-[16px] h-[16px] rounded-full bg-[#CB9A42] relative z-10" />
                </div>

                <div className="flex-1 flex flex-col pt-[4px] ml-[48px] max-[425px]:ml-[16px] lg:ml-0">
                  <div className="flex flex-row w-full items-start justify-between gap-3 lg:gap-0">
                    <div className="shrink-0 text-[36px] font-semibold text-[#00249C] leading-none mr-[24px] max-[425px]:mr-0 lg:mr-[86px]">
                      {item.year}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col mr-3 lg:mr-0 lg:w-[599px] lg:flex-none">
                      <h3 className="text-[28px] font-semibold text-[#00249C] leading-[1.2] mb-[10px] lg:mb-[16px]">
                        {item.title}
                      </h3>

                      <p className="text-[24px] max-[425px]:text-[18px] font-medium text-[#1E1E1E] leading-[1.3]">
                        {item.desc}
                      </p>
                    </div>

                    <div className="w-[245px] h-[216px] max-[425px]:hidden lg:w-[372px] lg:h-[146px] shrink-0 rounded-[12px] lg:rounded-[15px] overflow-hidden relative lg:ml-auto">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className={`object-cover ${index < 2 ? "grayscale" : ""}`}
                      />
                    </div>
                  </div>

                  {index !== historyEvents.length - 1 && (
                    <div className="w-full h-[1px] bg-[#CB9A42] mt-[24px] lg:mt-[30px]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
