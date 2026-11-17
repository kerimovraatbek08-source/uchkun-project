'use client';

import { featuredNews } from '@/entities/news/model/data';
import { NewsCard } from '@/entities/news/ui/NewsCard';
import type { HomeNews } from "@/shared/api/fetchHome";
import { useTranslations } from 'next-intl';

type NewsSectionProps = { news?: HomeNews[] };

export function NewsSection({ news }: NewsSectionProps) {
  const t = useTranslations('Home');
  const items = news?.length ? news : Array.from({ length: featuredNews.count }, () => ({ title: t('newsFallbackTitle'), short_description: t('newsFallbackDescription'), image: null }));
  return (
    <section className="mx-auto max-w-[1440px] px-[80px] pb-[100px] max-[1050px]:px-[24px] max-[1050px]:pb-[80px] max-[600px]:px-[16px]">
      <h2 className="mb-[32px] text-[48px] leading-[1.2] font-bold text-[#00249c] after:mt-[12px] after:block after:h-[2px] after:w-[159px] after:bg-[#cb9a42] after:content-[''] max-[1050px]:text-[40px] max-[600px]:mb-[20px] max-[600px]:text-center max-[600px]:text-[24px] max-[600px]:after:mx-auto max-[600px]:after:mt-[2px] max-[600px]:after:w-[160px]">{t('newsTitle')}</h2>
      <div className="grid grid-cols-3 grid-rows-[repeat(2,250px)] gap-[20px] max-[1050px]:grid-cols-2 max-[1050px]:grid-rows-[repeat(2,218px)] max-[600px]:grid-rows-[280px] max-[600px]:gap-[16px]">
        {items.map((item, index) => <NewsCard item={item} index={index} key={`${item.title}-${index}`} />)}
      </div>
    </section>
  );
}
