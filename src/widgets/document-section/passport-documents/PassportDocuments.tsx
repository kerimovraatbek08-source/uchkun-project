
"use client";

import Image from "next/image";

import Security from "./img/gcp_security.svg";
import Settings from "./img/arcticons_settings.svg";
import diplom from "./img/Rectangle 41 .png";

import { useDocuments } from "@/app/(pages)/document/model/useDocuments";
import { useTranslations } from "next-intl";

const PassportDocuments = () => {
  const t = useTranslations("Documents");
  const { data } = useDocuments();

  // Показываем только первый документ — паспорта и ID-карты
  const document = data?.find((item) => item.id === 1);

  const featureIcons = [Security, Settings];

  return (
    <main className="w-full mt-[50px] md:mt-[120px]">
      <div
        className="
          container mx-auto grid w-full
          grid-cols-[minmax(0,45%)_minmax(0,55%)]
          items-center gap-0
          max-[500px]:flex
          max-[500px]:flex-col
          max-[500px]:gap-0
        "
      >
        {/* Текстовая часть */}
        <section
          className="
            flex min-w-0 w-full flex-col
            pr-[3%]
            max-[500px]:order-2
            max-[500px]:mt-[5%]
            max-[500px]:pr-0
          "
        >
          {document && (
            <>
              {/* Заголовок документа */}
              <h2
                className="
                  m-0 w-[80%]
                  font-sans font-normal
                  text-[clamp(16px,1.95vw,28px)]
                  leading-[1.28]
                  text-[#00249C]
                  max-[1023px]:w-[90%]
                  max-[1023px]:text-[clamp(14px,1.6vw,20px)]
                  max-[500px]:w-full
                  max-[500px]:text-[20px]
                  max-[500px]:leading-[1.2]
                "
              >
                {document.title}
              </h2>

              {/* Описание документа */}
              <p
                className="
                  m-0 mt-[4%] w-[95%]
                  font-sans font-normal
                  text-[clamp(10px,1.12vw,16px)]
                  leading-[1.55]
                  text-black
                  max-[1023px]:mt-[2%]
                  max-[1023px]:w-[95%]
                  max-[1023px]:text-[clamp(9px,1vw,12px)]
                  max-[500px]:mt-[3%]
                  max-[500px]:w-full
                  max-[500px]:text-[14px]
                  max-[500px]:leading-[1.3]
                "
              >
                {document.description}
              </p>

              {/* Особенности документа */}
              {document.features
                ?.slice()
                .sort((a, b) => a.order - b.order)
                .map((feature, index) => (
                  <div
                    key={feature.id}
                    className={`
                      ${index === 0 ? "mt-[9%]" : "mt-[6%]"}
                      flex items-center gap-[2%]
                      max-[1023px]:mt-[5%]
                      max-[500px]:mt-[7%]
                      max-[500px]:gap-[3%]
                    `}
                  >
                    <div
                      className="
                        flex aspect-square w-[10.35%] shrink-0
                        items-center justify-center rounded-[16%]
                        bg-[#00249C]
                        max-[500px]:w-[13%]
                      "
                    >
                      <Image
                        src={featureIcons[index % featureIcons.length]}
                        alt={feature.title}
                        className="h-[58%] w-[58%]"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3
                        className="
                          m-0 font-sans font-medium
                          text-[clamp(12px,1.12vw,16px)]
                          leading-[1.2]
                          text-[#00249C]
                          max-[1023px]:text-[clamp(10px,1.15vw,12px)]
                          max-[500px]:text-[14px]
                          max-[500px]:leading-[1.2]
                        "
                      >
                        {feature.title}
                      </h3>

                      <p
                        className="
                          m-0 mt-[3%]
                          font-sans font-normal
                          text-[clamp(10px,1.12vw,16px)]
                          leading-[1.2]
                          text-black
                          max-[1023px]:mt-[1%]
                          max-[1023px]:text-[clamp(9px,1vw,10px)]
                          max-[500px]:text-[12px]
                          max-[500px]:leading-[1.25]
                        "
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
            </>
          )}
        </section>

        {/* Изображение */}
        <section
          className="
            relative aspect-[700/399] w-full min-w-0
            overflow-hidden rounded-[3%]
            max-[500px]:order-1
            max-[500px]:aspect-[340/180]
            max-[500px]:rounded-[10px]
          "
        >
          <Image
            src={document?.image ?? diplom}
            alt={document?.title ?? t("passportAlt")}
            fill
            priority
            sizes="(max-width: 500px) 100vw, (max-width: 1023px) 55vw, 50vw"
            className="object-cover"
          />
        </section>
      </div>
    </main>
  );
};

export default PassportDocuments;
