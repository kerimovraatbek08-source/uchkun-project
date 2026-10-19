'use client';

import Link from 'next/link';
import { featuredNews } from '@/entities/news/model/data';
import { useLanguage } from '@/shared/i18n/language';

type SearchResultCardProps = { index: number };

export function SearchResultCard({ index }: SearchResultCardProps) {
  const { t } = useLanguage();

  return (
    <Link
      href="/news"
      className="flex min-h-[104px] w-full gap-[12px] rounded-[12px] border border-[#00249c] bg-white p-[10px] transition-colors hover:bg-[#f5f7ff] focus-visible:outline-2 focus-visible:outline-[#00249c] max-[600px]:min-h-[114px] max-[600px]:gap-[8px] max-[600px]:p-[7px]"
    >
      <img
        src="/figma/af16e.png"
        alt=""
        width={148}
        height={88}
        className="h-[88px] w-[148px] shrink-0 rounded-[8px] object-cover max-[600px]:h-[96px] max-[600px]:w-[92px]"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <p className="line-clamp-3 text-[14px] leading-[1.2] font-semibold text-[#00249c] max-[600px]:text-[12px]">
          {t(featuredNews.title)}
        </p>
        <time dateTime="2026-12-04" className="self-end text-[11px] text-[#747474]">04.12.26</time>
      </div>
    </Link>
  );
}
