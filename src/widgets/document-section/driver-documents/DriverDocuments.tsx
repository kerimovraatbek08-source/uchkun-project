import Image from "next/image";
import MyImg from "./img/Rectangle 44.png";
import Star from "./img/Star.svg";
import Vector from "./img/Vector.svg";
import Settings from "./img/Settings.svg";

const items = [
  {
    title: "Краткое введение",
    description: "Общая информация о документах.",
    icon: Vector,
  },
  {
    title: "Свидетельство о регистрации транспортного средства",
    description: "Что это и как оформляется",
    icon: Settings,
  },
  {
    title: "Элементы защиты",
    description: "Защитные элементы и степени защиты.",
    icon: Settings,
  },
  {
    title: "Основные преимущества",
    description: "Удобство, безопасность, надежность.",
    icon: Star,
  },
];

const DriverDocuments = () => {
  return (
    <main className="container py-[5%]">
      <section
        className="
    grid grid-cols-1 items-start gap-6

    min-[500px]:grid-cols-1

    min-[800px]:grid-cols-[40%_minmax(0,1fr)]
    min-[800px]:gap-[3%]

    min-[1100px]:grid-cols-[43%_minmax(0,1fr)]
    min-[1100px]:gap-[2.4%]
  "
      >
        {/* Изображение */}
        <div className="w-full min-w-0">
          <Image
            src={MyImg}
            alt="Водительское удостоверение и свидетельство о регистрации транспортного средства"
            priority
            className="
  block w-full h-auto object-cover rounded-[11px]

  min-[500px]:aspect-[16/9]

  min-[800px]:aspect-[291/265]

  min-[1100px]:aspect-[538/399]
  min-[1100px]:rounded-[20px]
"
          />
        </div>

        {/* Правая часть */}
        <div className="flex min-w-0 flex-col">
          <h2
            className="
              text-[clamp(18px,2.1vw,28px)]
              font-normal leading-[1.3]
              text-custom-primary
            "
          >
            Водительское удостоверение и свидетельство о регистрации
            транспортного средства
          </h2>

          <p
            className="
              mt-[2%] text-[clamp(12px,1.2vw,16px)]
              leading-[1.55] text-black
            "
          >
            Документы, которые подтверждают право на управление транспортным
            средством и его регистрацию в государственном реестре.
          </p>

          {/* Информационные блоки */}
          <div
            className="
  mt-6 grid grid-cols-1 gap-x-4 gap-y-6

  min-[500px]:grid-cols-2
  min-[500px]:gap-x-5
  min-[500px]:gap-y-6

  min-[800px]:mt-0
  min-[800px]:gap-x-3
  min-[800px]:gap-y-6

  min-[1100px]:mt-[9%]
  min-[1100px]:gap-x-6
  min-[1100px]:gap-y-[8%]
"
          >
            {items.map((item) => (
              <div
                key={item.title}
                className="
                  flex min-w-0 items-center gap-[4%]
                  min-[500px]:items-start
                "
              >
                {/* Иконка */}
                <div
                  className="
                    flex aspect-square w-[22%] shrink-0
                    items-center justify-center
                    rounded-[10px] bg-custom-primary
                    min-[500px]:w-[24%]
                    min-[1100px]:w-[16.3%]
                  "
                >
                  <Image
                    src={item.icon}
                    alt=""
                    className="h-[58%] w-[58%] object-contain"
                  />
                </div>

                {/* Текст */}
                <div className="min-w-0 flex-1">
                  <h3
                    className="
                      text-[clamp(12px,1.2vw,16px)]
                      font-medium leading-[1.25]
                      text-custom-primary
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-[3%] text-[clamp(11px,1.1vw,16px)]
                      leading-[1.3] text-black
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default DriverDocuments;
