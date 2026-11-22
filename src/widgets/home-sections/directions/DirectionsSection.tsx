'use client';

import { companyDirections } from '@/entities/home/model/data';
import type { HomeDirection } from "@/shared/api/fetchHome";
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { getAssetUrl } from '@/shared/api/utils';

const directionRoutes = [
  "/document",
  "/security-printing",
  "/marking",
  "/priting",
] as const;

function resolveDirectionRoute(item: HomeDirection, index: number): string {
  const id = item.id?.toLowerCase() || '';
  if (id.includes('doc') || id.includes('passport')) return '/document';
  if (id.includes('secur')) return '/security-printing';
  if (id.includes('mark')) return '/marking';
  if (id.includes('book') || id.includes('print')) return '/priting';

  if (item.url) {
    const clean = item.url.replace(/\/+$/, '');
    if (clean === '/documents' || clean === '/document') return '/document';
    if (clean === '/print-books' || clean === '/printing' || clean === '/priting') return '/priting';
    if (clean.startsWith('/')) return clean;
  }

  return directionRoutes[index % directionRoutes.length] || '/';
}

type DirectionsSectionProps = { directions?: HomeDirection[] };

export function DirectionsSection({ directions }: DirectionsSectionProps) {
  const t = useTranslations('Home');
  const items = directions?.length ? directions : companyDirections.map((item, index) => ({ id: item.name, title: t(`direction${index + 1}`), url: "", image: null }));
  return (
    <section id="directions" className="mx-auto max-w-[1440px] px-[80px] pb-[63px] max-[1050px]:px-[24px] max-[1050px]:pb-[57px] max-[600px]:px-[16px] max-[600px]:py-[60px]">
      <h2 className="mb-[32px] text-[48px] leading-[1.2] font-bold text-[#00249c] after:mt-[12px] after:block after:h-[2px] after:w-[159px] after:bg-[#cb9a42] after:content-[''] max-[1050px]:text-[40px] max-[600px]:mb-[20px] max-[600px]:text-center max-[600px]:text-[24px] max-[600px]:after:mx-auto max-[600px]:after:mt-[2px] max-[600px]:after:w-[160px]">{t('directionsTitle')}</h2>
      <div className="grid grid-cols-4 gap-[20px] max-[1050px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-[18px]">
        {items.map((item, index) => (
          <Link
            key={item.id}
            href={resolveDirectionRoute(item, index)}
            aria-label={item.title}
            className="flex h-[354px] flex-col items-center justify-end gap-[20px] rounded-[10px] bg-cover bg-center px-[10px] pb-[64px] text-center text-[18px] text-white transition-[filter] hover:brightness-110 max-[600px]:h-[238px] max-[600px]:gap-[12px] max-[600px]:pb-[34px]"
            style={{ backgroundImage: `linear-gradient(180deg, rgba(30,30,30,.25) 41%, #00249c 100%), url('${getAssetUrl(item.image) ?? `/figma/${companyDirections[index % companyDirections.length].photo}`}')` }}
          >
            <img src={`/figma/${companyDirections[index % companyDirections.length].icon}`} width={72} height={72} alt="" />
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
