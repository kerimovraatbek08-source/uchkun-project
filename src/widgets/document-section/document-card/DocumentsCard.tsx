import Image from "next/image";

import Security from "./img/gcp_security.svg";
import Settings from "./img/arcticons_settings.svg";
import Star from "./img/Star.svg";

const cards = [
  {
    title: "Информационная безопасность и национальная независимость",
    description: "Защитные элементы и степени защиты.",
    image: Security,
    alt: "Информационная безопасность",
    dark: true,
  },
  {
    title: "Технологические особенности и качество",
    description: "Современные технологии и строгие стандарты производства",
    image: Settings,
    alt: "Технологические особенности",
    dark: false,
  },
  {
    title: "Стратегические качества",
    description: "Вклад в стабильность и развитие государства",
    image: Star,
    alt: "Стратегические качества",
    dark: true,
  },
];

export const DocumentsCard = () => {
  return (
    <section className="w-full min-w-0 border-y border-custom-primary bg-white">
      <div className="container">
        <div
          className="
            flex w-full min-w-0 flex-col items-center
            gap-8 py-[10%]

            min-[500px]:flex-row
            min-[500px]:items-center
            min-[500px]:justify-between
            min-[500px]:gap-[3%]
            min-[500px]:py-[4%]

            min-[1024px]:gap-[4%]
            min-[1024px]:py-[3.5%]
          "
        >
          {/* Текстовый блок */}
          <div
            className="
              w-full min-w-0

              min-[500px]:w-[30%]
              min-[500px]:shrink-0

              min-[1024px]:w-[30%]
              min-[1024px]:max-w-[422px]
            "
          >
            <h2
              className="
                mb-[5%] text-[clamp(18px,5vw,20px)]
                font-normal leading-[1.15]
                text-custom-primary

                min-[500px]:mb-[5%]
                min-[500px]:text-[clamp(12px,1.6vw,16px)]

                min-[1024px]:text-[clamp(20px,2vw,28px)]
              "
            >
              Документы государственного значения
            </h2>

            <p
              className="
                text-[clamp(14px,4vw,16px)]
                font-normal leading-[1.55]
                text-custom-primary

                min-[500px]:text-[clamp(9px,1vw,12px)]
                min-[500px]:leading-[1.4]

                min-[1024px]:text-[clamp(12px,1.15vw,16px)]
                min-[1024px]:leading-[1.55]
              "
            >
              Мы создаем документы, которые обеспечивают информационную
              безопасность, укрепляют национальную независимость и поддерживают
              развитие государства.
            </p>
          </div>

          {/* Карточки */}
          <div
            className="
              grid w-full grid-cols-1 gap-[4%]

              min-[500px]:w-[67%]
              min-[500px]:grid-cols-3
              min-[500px]:gap-[2%]

              min-[1024px]:w-[66%]
              min-[1024px]:gap-[2.5%]
            "
          >
            {cards.map((card) => (
              <article
                key={card.title}
                className={`
                  relative box-border
                  aspect-[320/294] w-full min-w-0
                  overflow-hidden rounded-[15px]
                  bg-gradient-to-b
                  ${
                    card.dark
                      ? "from-white/30 to-custom-primary/30 bg-custom-primary"
                      : "from-white/50 to-custom-primary/50 bg-white"
                  }

                  min-[500px]:aspect-[131/121]
                  min-[500px]:rounded-[8px]

                  min-[1024px]:aspect-[250/230]
                  min-[1024px]:rounded-[15px]
                `}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={44}
                  height={44}
                  className="
                    absolute left-[8%] top-[10.5%]
                    h-[15%] w-[15%] object-contain

                    min-[500px]:left-[7.5%]
                    min-[500px]:top-[13%]
                    min-[500px]:h-[15%]
                    min-[500px]:w-[15%]

                    min-[1024px]:left-[8.8%]
                    min-[1024px]:top-[14%]
                    min-[1024px]:h-[15.2%]
                    min-[1024px]:w-[15.2%]
                  "
                />

                <div
                  className={`
                    absolute left-[8%] right-[8%] top-[39%]
                    ${card.dark ? "text-white" : "text-custom-primary"}

                    min-[500px]:left-[7.5%]
                    min-[500px]:right-[7.5%]
                    min-[500px]:top-[39%]
                  `}
                >
                  <h3
                    className="
                      mb-[3%] text-[clamp(13px,4.5vw,18px)]
                      font-medium leading-[1.22]

                      min-[500px]:mb-0
                      min-[500px]:text-[clamp(8px,1vw,10px)]
                      min-[500px]:leading-[1.2]

                      min-[1024px]:mb-[3%]
                      min-[1024px]:text-[clamp(11px,1.1vw,14px)]
                      min-[1024px]:leading-[1.22]
                    "
                  >
                    {card.title}
                  </h3>

                  <p
                    className="
                      text-[clamp(12px,4vw,16px)]
                      font-normal leading-[1.25]

                      min-[500px]:hidden

                      min-[1024px]:block
                      min-[1024px]:text-[clamp(10px,1.1vw,14px)]
                      min-[1024px]:leading-[1.22]
                    "
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
