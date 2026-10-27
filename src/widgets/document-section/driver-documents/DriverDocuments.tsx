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
    <main className="w-full py-[5%]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* На мобилках и планшетах элементы идут друг под другом, на десктопе — в строку */}
        <section className="flex flex-col lg:grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
          
          {/* Изображение (на планшетах и мобилках сверху, на десктопе слева) */}
          <div className="w-full lg:col-span-5 min-w-0">
            <Image
              src={MyImg}
              alt="Водительское удостоверение и свидетельство о регистрации транспортного средства"
              priority
              className="
                w-full h-auto object-cover rounded-xl
                aspect-[16/9] sm:aspect-[16/10] lg:aspect-[538/399]
                lg:rounded-[20px]
              "
            />
          </div>

          {/* Правая часть с текстом и карточками */}
          <div className="w-full lg:col-span-7 flex flex-col min-w-0">
            <h2
              className="
                text-xl sm:text-2xl lg:text-3xl
                font-normal leading-snug
                text-custom-primary
              "
            >
              Водительское удостоверение и свидетельство о регистрации
              транспортного средства
            </h2>

            <p
              className="
                mt-3 text-sm sm:text-base
                leading-relaxed text-black
              "
            >
              Документы, которые подтверждают право на управление транспортным
              средством и его регистрацию в государственном реестре.
            </p>

            {/* Карточки: на планшетах и выше четко в 2 колонки (два ряда) */}
            <div
              className="
                mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2
                gap-6
              "
            >
              {items.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 min-w-0"
                >
                  {/* Иконка */}
                  <div
                    className="
                      flex aspect-square w-12 sm:w-14 shrink-0
                      items-center justify-center
                      rounded-xl bg-custom-primary text-white
                    "
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      className="w-6 h-6 object-contain"
                    />
                  </div>

                  {/* Текст карточки */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="
                        text-sm sm:text-base
                        font-medium leading-tight
                        text-custom-primary
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-1 text-xs sm:text-sm
                        leading-normal text-black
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
      </div>
    </main>
  );
};

export default DriverDocuments;