'use client';

import Link from 'next/link';
import { companyStats } from '@/entities/home/model/data';
import type { HomeResponse } from "@/shared/api/fetchHome";

type AboutSectionProps = { about?: HomeResponse["about"] };

export function AboutSection({ about }: AboutSectionProps) {
  const statistics = about?.statistics?.length ? about.statistics : companyStats;
  return (
    <section id="about" className="mx-auto grid min-h-[505px] max-w-[1440px] grid-cols-[550px_1fr] gap-[56px] px-[80px] pb-[100px] pt-[83px] max-[1050px]:block max-[1050px]:min-h-[748px] max-[1050px]:px-[24px] max-[1050px]:py-[60px] max-[600px]:relative max-[600px]:min-h-[720px] max-[600px]:bg-[#f3f6fa] max-[600px]:px-[16px]">
      <div className="max-[1050px]:mx-auto max-[1050px]:max-w-[500px] max-[600px]:relative max-[600px]:isolate max-[600px]:before:pointer-events-none max-[600px]:before:absolute max-[600px]:before:top-[20px] max-[600px]:before:left-1/2 max-[600px]:before:z-[-1] max-[600px]:before:h-[275px] max-[600px]:before:w-[275px] max-[600px]:before:-translate-x-1/2 max-[600px]:before:-rotate-[30deg] max-[600px]:before:bg-[url('/figma/4d632.png')] max-[600px]:before:bg-contain max-[600px]:before:bg-center max-[600px]:before:bg-no-repeat max-[600px]:before:opacity-30">
        <h2 className="mb-[32px] text-[48px] leading-[1.2] font-bold text-[#00249c] after:mt-[12px] after:block after:h-[2px] after:w-[159px] after:bg-[#cb9a42] after:content-[''] max-[1050px]:text-[40px] max-[600px]:text-center max-[600px]:text-[48px] max-[600px]:after:mx-auto">{about?.title ?? "О нас"}</h2>
        <h3 className="mb-[20px] text-[32px] leading-[1.2] font-bold max-[1050px]:hidden">Мы создаём ценность для будущих поколений</h3>
        <p className="text-[18px] leading-[1.4] max-[1050px]:hidden">{about?.description ?? "ГП «Учкун» — современное предприятие, объединяющее многолетний опыт, современные технологии и профессиональную команду. Мы производим качественную продукцию, развиваем производственные мощности и вносим вклад в экономическое развитие Кыргызстана."}</p>
        <div className="hidden max-[1050px]:block">
          <h3 className="mb-[20px] text-[32px] leading-[1.2] font-bold text-[#093054] max-[600px]:font-medium">Надёжность и опыт на службе государства</h3>
          <p className="mb-[18px] text-[16px] leading-[1.4] text-[#14334d]">АО «Учкун» — ведущий производитель защищенной полиграфической продукции и государственных документов в Кыргызской Республике с 1926 года.</p>
          <p className="mb-[18px] text-[16px] leading-[1.4] text-[#14334d]">Мы сочетаем многолетний опыт и современные технологии, чтобы обеспечивать высокое качество, безопасность и доверие миллионов граждан.</p>
          <Link href="/enterprise" className="mt-[40px] hidden items-center justify-between border border-[#1a6bad] px-[16px] py-[10px] text-[16px] text-[#1a6bad] max-[600px]:flex">
            Подробнее о предприятии <span>→</span>
          </Link>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-4 gap-[24px] pt-[34px] max-[1050px]:mx-auto max-[1050px]:mt-[30px] max-[1050px]:max-w-[673px] max-[600px]:hidden">
          {statistics.map((item, index) => (
          <div key={item.label} className="min-w-0 text-center">
            <img src={`/figma/${companyStats[index]?.icon ?? companyStats[0].icon}`} width={48} height={48} alt="" className="mx-auto mb-[10px]" />
            <strong className="flex min-h-[96px] items-start justify-center text-[40px] leading-[1.2] font-semibold [overflow-wrap:anywhere]">{item.value}</strong>
            <span className="block border-t-[2px] border-[#111827] pt-[10px] text-left text-[18px]">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
