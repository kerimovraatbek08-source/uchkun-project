import Image from "next/image";
import NewsCard from "../NewsCard/NewsCard";
import NewsImage from "../../img/detail.png";

const title =
  "ОАО «Учкун» объявляет, что с 18 сентября 2026 года прекратит продажу учебников и учебных материалов частным образовательным организациям";

const description = `Уважаемые клиенты!

ОАО «Учкун» информирует, что с 18 сентября 2026 года в связи с прекращением действия лицензионного договора с ГУ «Издательский дом «Окуу китеби» при Министерстве просвещения Кыргызской Республики прекращается реализация учебников и учебных материалов частным образовательным организациям и иным конечным потребителям.

В связи с прекращением действия лицензионных прав ОАО «Учкун» не осуществляет прием новых заявок и заказов на приобретение указанной продукции.
По вопросам дальнейшего приобретения учебников и учебных материалов просим обращаться в Министерство просвещения Кыргызской Республики и ГУ «Издательский дом «Окуу китеби».

Благодарим за понимание и приносим извинения за возможные неудобства.`;

export function NewsDetail() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-7 sm:px-6 lg:px-0 lg:pt-[112px]">
      <article className="mx-auto w-full max-w-[846px]">
        <time className="mb-4 block text-[10px] leading-[22px] text-black sm:text-[16px]">
          11.07.2025г.
        </time>

        <h1 className="mb-4 text-[16px] font-bold leading-[1.2] text-black sm:text-[24px]">
          {title}
        </h1>

        <div className="relative mx-auto mb-4 aspect-[328/196] w-full overflow-hidden sm:aspect-[720/340] lg:aspect-[846/340]">
          <Image
            src={NewsImage}
            alt="Учебник «Табигый илимдер»"
            fill
            priority
            sizes="(max-width: 639px) 328px, (max-width: 1023px) 720px, 846px"
            className="object-cover"
          />
        </div>

        <h2 className="mb-4 text-[14px] font-semibold leading-[1.2] text-black sm:text-[18px]">
          УВЕДОМЛЕНИЕ
        </h2>

        <div className="whitespace-pre-line text-[14px] leading-[1.2] text-black sm:text-[18px]">
          {description}
        </div>
      </article>

      <section className="mx-auto mt-12 w-full max-w-[1282px] sm:mt-16">
        <h2 className="mb-5 text-center text-[16px] font-semibold leading-[1.2] text-black sm:text-[24px]">
          Другие новости
        </h2>
        <div className="mx-auto grid w-full grid-cols-2 gap-3 sm:gap-4 min-[1200px]:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index + 1}
              className={index === 2 ? "hidden min-[1200px]:block" : "min-w-0"}
            >
              <NewsCard id={index + 1} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
