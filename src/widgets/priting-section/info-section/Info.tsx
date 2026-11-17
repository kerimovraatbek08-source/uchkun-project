
"use client";

import { usePrintingInfo } from "@/app/(pages)/priting/model/usePriting";
import Image from "next/image";
import { useTranslations } from "next-intl";

import Securiti from "./img/gcp_security.svg";
import Settings from "./img/Settings.svg";
import people from "./img/bi_people-fill.svg";
import akar from "./img/akar-icons_book.svg";
import BookOpenCheck from "./img/arcticons_emoji-books.png";

export const Info = () => {
  const t = useTranslations("Printing");
  const { data } = usePrintingInfo();
  const advantages = data?.advantages ?? [];

  const icons = [Securiti, Settings, people, akar];

  return (
    <section className="container">
      <div
        className="
        grid grid-cols-1 gap-y-10
        min-[640px]:grid-cols-2 min-[640px]:gap-x-6 min-[640px]:gap-y-[50px]
        min-[1024px]:grid-cols-3 min-[1024px]:gap-x-8 min-[1024px]:gap-y-[80px]
      "
      >
        {advantages.map((advantage, index) => (
          <article key={advantage.id} className="w-full min-w-0">
            <div className="flex h-20 w-20 items-center justify-center rounded-[10px] bg-custom-primary">
              <Image
                src={icons[index] ?? Securiti}
                alt={advantage.icon}
                className="h-9 w-9 object-contain"
              />
            </div>

            <h2 className="mb-5 mt-[30px] text-2xl font-semibold leading-[29px] text-[#00249C]">
              {advantage.title}
            </h2>

            <p className="w-full max-w-[355px] text-xl leading-6 text-black">
              {advantage.description}
            </p>
          </article>
        ))}

        {/* Блок с цитатой */}
        <div
          className="
          col-span-1 flex w-full min-w-0 flex-col items-center justify-center
          gap-6 rounded-[20px] border border-[#00249C] bg-[#ECF5FD] p-6
          min-[640px]:col-span-2 min-[640px]:h-[306px] min-[640px]:flex-row
          min-[1024px]:col-span-2 min-[1024px]:col-start-2
          min-[1024px]:row-start-2
          min-[1440px]:ml-[250px] min-[1440px]:w-[676px]
          min-[1440px]:gap-8 min-[1440px]:p-8
          max-[639px]:h-[469px]
          mb-[80px]
        "
        >
          <div
            className="
            h-[2px] w-[142px] shrink-0 bg-[#00249C]
            min-[640px]:h-[142px] min-[640px]:w-[2px]
          "
          />

          <p
            className="
            w-full text-center text-xl leading-[29px] text-[#00249C]
            min-[640px]:flex-1 min-[640px]:text-left
            min-[1440px]:w-[274px] min-[1440px]:flex-none
            min-[1440px]:text-2xl
          "
          >
            {data?.quote}
          </p>

          <div
            className="
            h-28 w-28 shrink-0
            min-[640px]:h-32 min-[640px]:w-32
            min-[1440px]:h-[154px] min-[1440px]:w-[154px]
          "
          >
            <Image
              src={BookOpenCheck}
              alt={t("bookAlt")}
              className="h-full w-full object-contain"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
