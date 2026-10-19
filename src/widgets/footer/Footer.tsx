'use client';

import Link from 'next/link';
import { useLanguage } from '@/shared/i18n/language';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto w-full shrink-0 bg-[#111827] text-white">
      <div className="mx-auto flex h-[139px] max-w-[1440px] flex-col items-center px-[16px] pt-[20px] min-[601px]:h-[94px] min-[601px]:flex-row min-[601px]:items-start min-[601px]:gap-[36px] min-[601px]:px-[24px] min-[601px]:pt-[36px] min-[1100px]:h-[122px] min-[1100px]:gap-[108px] min-[1100px]:px-[80px]">
        <Link href="/" aria-label="Учкун — главная" className="shrink-0 min-[601px]:mt-[6px] min-[1100px]:mt-[9px]">
          <img src="/figma/4f8d6.svg" alt="Учкун" width={136} height={32} className="h-[32px] w-[136px] min-[601px]:h-[24px] min-[601px]:w-[100px] min-[1100px]:h-[32px] min-[1100px]:w-[136px]" />
        </Link>
        <p className="mt-[16px] w-full max-w-[328px] text-[10px] leading-[1.4] min-[601px]:mt-0 min-[601px]:max-w-[532px] min-[601px]:text-[12px] min-[1100px]:max-w-none min-[1100px]:text-[18px]">
          {t('© 2011-2026 ОАО «Учкун» — полиграфическое предприятие государственного значения.')}
          <br />
          {t('Копирование материалов возможно только с письменного разрешения администрации.')}
        </p>
      </div>
      <div className="flex h-[40px] items-center justify-center gap-[10px] bg-white text-black min-[601px]:h-[52px]">
        <img src="/figma/7104a.svg" alt="" width={18} height={30} className="h-[30px] w-[18px]" />
        <span className="font-[Montserrat,Arial,sans-serif] text-[20px] font-bold leading-none uppercase whitespace-nowrap min-[601px]:text-[26px]">MADE BY GEEKS PRO</span>
      </div>
    </footer>
  );
};
