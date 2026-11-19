
"use client";

import Image from "next/image";

import Security from "./img/gcp_security.svg";
import Settings from "./img/arcticons_settings.svg";
import Star from "./img/Star.svg";

import { useDocuments } from "@/app/(pages)/document/model/useDocuments";

const icons = [Security, Settings, Star];

export const DocumentsCard = () => {
  const { data } = useDocuments();

  const document = data?.find((item) => item.id === 3);

  const features = document?.features
    ?.slice()
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);

  return (
    <section className="w-full border-y border-custom-primary bg-white">
      <div className="container">
        <div
          className="
            flex w-full flex-col gap-8 py-10
            min-[500px]:flex-row
            min-[500px]:items-center
            min-[500px]:justify-between
            min-[500px]:gap-[3%]
            min-[1024px]:gap-[4%]
            min-[1024px]:py-[70px]
          "
        >
          {/* Текст слева */}
          <div
            className="
              w-full min-w-0
              min-[500px]:w-[30%]
              min-[500px]:shrink-0
              min-[1024px]:max-w-[422px]
            "
          >
            <h2
              className="
                mb-5 font-normal text-custom-primary
                text-[20px] leading-[1.3]
                min-[500px]:text-[16px]
                min-[1024px]:text-[28px]
                min-[1024px]:leading-[36px]
              "
            >
              {document?.title}
            </h2>

            <p
              className="
                text-custom-primary font-normal
                text-[14px] leading-[1.55]
                min-[500px]:text-[12px]
                min-[1024px]:text-[16px]
                min-[1024px]:leading-[25px]
              "
            >
              {document?.description}
            </p>
          </div>

          {/* Три карточки */}
          <div
            className="
              grid w-full grid-cols-1 gap-4
              min-[500px]:w-[67%]
              min-[500px]:grid-cols-3
              min-[500px]:gap-[10px]
              min-[1024px]:w-[66%]
              min-[1024px]:gap-[20px]
            "
          >
            {features?.map((feature, index) => {
              const dark = index !== 1;

              return (
                <article
                  key={feature.id}
                  style={{
                    background: dark
                      ? "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(0,36,156,0.3) 100%), #00249C"
                      : "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(0,36,156,0.5) 100%), #FFFFFF",
                  }}
                  className={`
                    relative box-border
                    aspect-[250/230]
                    w-full min-w-0
                    overflow-hidden
                    rounded-[15px]

                    ${dark ? "text-white" : "text-custom-primary"}

                    min-[500px]:rounded-[10px]
                    min-[1024px]:rounded-[15px]
                  `}
                >
                  {/* Иконка */}
                  <Image
                    src={icons[index]}
                    alt={feature.title}
                    width={35}
                    height={35}
                    className={`
                      absolute
                      left-[8%]
                      top-[14%]
                      h-[35px]
                      w-[35px]
                      object-contain
                      ${dark ? "brightness-0 invert" : ""}
                    `}
                  />

                  {/* Заголовок и описание */}
                  <div
                    className="
                      absolute
                      left-[8%]
                      right-[8%]
                      top-[39%]
                    "
                  >
                    <h3
                      className="
                        mb-[10px]
                        text-[14px]
                        font-medium
                        leading-[17px]
                      "
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="
                        text-[14px]
                        font-normal
                        leading-[17px]
                      "
                    >
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
