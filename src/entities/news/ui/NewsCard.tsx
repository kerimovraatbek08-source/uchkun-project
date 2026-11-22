'use client';

import Link from 'next/link';
import type { HomeNews } from "@/shared/api/fetchHome";
import { useTranslations } from 'next-intl';
import { getAssetUrl } from '@/shared/api/utils';

type NewsCardProps = { index: number; item?: HomeNews };

export function NewsCard({ index, item }: NewsCardProps) {
  const t = useTranslations('Home');
  const featured = index === 0;
  const fallbackImage = `/figma/${featured ? 'af16e.png' : 'bc62e.png'}`;
  const newsHref = item?.id ? `/news/${item.id}` : (item?.url || item?.link || '/news');
  return (
    <Link
      href={newsHref}
      className={`relative flex flex-col justify-end overflow-hidden rounded-[6px] bg-white bg-center text-white leading-[1.2] max-[1050px]:p-[6px] max-[600px]:text-[14px] max-[600px]:[&:nth-child(n+3)]:hidden min-[601px]:max-[1050px]:[&:nth-child(n+4)]:hidden ${featured
        ? 'row-span-2 p-[16px] text-[16px] max-[1050px]:p-[10px] max-[1050px]:text-[14px] max-[600px]:row-span-1 max-[600px]:p-[6px]'
        : 'p-[10px] text-[12px] max-[600px]:p-[6px]'}`}
    >
      <img
        className={`absolute top-0 left-0 w-full object-cover max-[600px]:h-[150px] ${featured ? 'h-[72%]' : 'h-[74%]'}`}
        src={getAssetUrl(item?.image) ?? fallbackImage}
        onError={(event) => {
          if (event.currentTarget.src !== new URL(fallbackImage, window.location.href).href) {
            event.currentTarget.src = fallbackImage;
          }
        }}
        alt=""
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${featured
          ? 'bg-[linear-gradient(180deg,rgba(75,70,70,.15)_25%,rgba(128,145,205,.65)_61%,rgba(64,91,181,.825)_69%,#00249c_100%)]'
          : 'bg-[linear-gradient(180deg,rgba(75,70,70,.18)_36%,rgba(15,33,93,.65)_63%,rgba(8,35,125,.825)_70%,#00249c_100%)]'}`}
      />
      <div className="relative z-[1]">
        <strong className="block font-semibold max-[600px]:font-medium">{item?.title ?? t('newsFallbackTitle')}</strong>
        <p className={`mt-[8px] text-[10px] leading-[1.4] max-[1050px]:max-h-[28px] max-[1050px]:overflow-hidden max-[600px]:hidden ${featured ? 'mt-[16px] text-[16px] max-[1050px]:max-h-none max-[1050px]:text-[12px]' : ''}`}>{item?.short_description ?? t('newsFallbackDescription')}</p>
      </div>
    </Link>
  );
}
