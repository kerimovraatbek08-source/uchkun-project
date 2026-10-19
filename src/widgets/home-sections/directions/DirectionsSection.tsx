'use client';

import { companyDirections } from '@/entities/home/model/data';
import { useLanguage } from '@/shared/i18n/language';

export function DirectionsSection() {
  const { t } = useLanguage();
  return (
    <section id="directions" className="mx-auto max-w-[1440px] px-[80px] pb-[63px] max-[1050px]:px-[24px] max-[1050px]:pb-[57px] max-[600px]:px-[16px] max-[600px]:py-[60px]">
      <h2 className="mb-[32px] text-[48px] leading-[1.2] font-bold text-[#00249c] after:mt-[12px] after:block after:h-[2px] after:w-[159px] after:bg-[#cb9a42] after:content-[''] max-[1050px]:text-[40px] max-[600px]:mb-[20px] max-[600px]:text-center max-[600px]:text-[24px] max-[600px]:after:mx-auto max-[600px]:after:mt-[2px] max-[600px]:after:w-[160px]">{t('Наши направления')}</h2>
      <div className="grid grid-cols-4 gap-[20px] max-[1050px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-[18px]">
        {companyDirections.map(item => (
          <div
            key={item.name}
            className={`flex h-[354px] flex-col items-center justify-end gap-[20px] rounded-[10px] bg-cover bg-center px-[10px] pb-[64px] text-center text-[18px] text-white transition-[filter] hover:brightness-110 max-[600px]:h-[238px] max-[600px]:gap-[12px] max-[600px]:pb-[34px] ${item.backgroundClass}`}
          >
            <img src={`/figma/${item.icon}`} width={72} height={72} alt="" />
            <span>{t(item.name)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
