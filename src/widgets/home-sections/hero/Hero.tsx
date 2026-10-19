'use client';

import Link from 'next/link';
import { heroFeatures } from '@/entities/home/model/data';
import { useLanguage } from '@/shared/i18n/language';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="min-h-[874px] bg-[linear-gradient(90deg,#011b37_0%,transparent_100%),url('/figma/ce9aa.png')] bg-cover bg-center text-white max-[1050px]:min-h-[548px] max-[600px]:min-h-[302px] max-[600px]:bg-[linear-gradient(90deg,#011b37,transparent),url('/figma/0983d.png')]">
      <div className="relative mx-auto min-h-[874px] max-w-[1440px] px-[80px] pb-[44px] pt-[280px] max-[1050px]:min-h-[548px] max-[1050px]:px-[24px] max-[1050px]:pb-[30px] max-[1050px]:pt-[98px] max-[600px]:min-h-[302px] max-[600px]:px-[16px] max-[600px]:pt-[83px]">
        <div className="pointer-events-none absolute right-[30px] top-[121px] hidden h-[151px] w-[100px] max-[600px]:block" aria-hidden="true">
          <div className="absolute left-0 top-0 h-[108px] w-[76px] -rotate-[3deg] rounded-[12px] bg-[#083357] pt-[74px] text-center font-serif text-[12px] text-[#e0c775]">ПАСПОРТ</div>
          <div className="absolute right-[-20px] top-[82px] flex h-[62px] w-[102px] rotate-[5deg] items-start gap-[4px] rounded-[10px] bg-white p-[6px] text-[#093054]">
            <b className="text-[20px]">ID</b>
            <span className="text-[7px] font-semibold">УДОСТОВЕРЕНИЕ<br />ЛИЧНОСТИ</span>
            <small className="absolute bottom-[8px] left-[5px] text-[6px] text-[#617a8c]">КЫРГЫЗСКАЯ РЕСПУБЛИКА</small>
          </div>
        </div>
        <h1 className="relative z-[1] max-w-[835px] text-[48px] leading-[1.2] font-bold max-[1050px]:max-w-[529px] max-[1050px]:text-[36px] max-[600px]:max-w-[328px] max-[600px]:text-[20px]">{t('Государственный траст основан на качественной печати.')}</h1>
        <p className="relative z-[1] mt-[34px] max-w-[726px] text-[32px] leading-[1.2] max-[1050px]:mt-[20px] max-[1050px]:max-w-[450px] max-[1050px]:text-[24px] max-[600px]:hidden">{t('Надежное производство во благо Кыргызстана')}</p>
        <p className="relative z-[1] mt-[18px] hidden max-w-[225px] text-[12px] leading-normal max-[600px]:block">{t('Защищённые документы, современная полиграфия и решения, которым доверяет государство.')}</p>
        <Link href="/about" className="mt-[86px] flex h-[46px] w-[236px] items-center justify-center rounded-[49px] bg-[#cb9a42] font-semibold max-[1050px]:mt-[35px] max-[600px]:hidden">{t('Подробнее')}</Link>
        <div className="mt-[83px] flex w-full max-w-[956px] justify-between gap-[20px] rounded-[20px] border border-[#cb9a42] bg-[#0a2139] p-[25px] max-[1050px]:mt-[35px] max-[1050px]:p-[15px] max-[600px]:hidden">
          {heroFeatures.map(item => (
            <div className="flex items-center gap-[12px] text-[16px] leading-[1.2] max-[1050px]:text-[12px]" key={item.name}>
              <img src={`/figma/${item.icon}`} width={48} height={48} alt="" className="max-[1050px]:h-[36px] max-[1050px]:w-[36px]" />
              <div className="max-w-[194px]">
                <strong className="block">{t(item.name)}</strong>
                <span className="mt-[4px] block text-[#f6f6f6]/60">{t(item.text)}</span>
              </div>
            </div>
          ))}
        </div>
        <img className="absolute bottom-[14px] left-1/2 h-[16px] w-[192px] -translate-x-1/2 max-[600px]:hidden" src="/figma/5db9e.svg" alt="" />
        <div className="absolute right-[80px] bottom-[44px] grid h-[60px] w-[60px] place-items-center rounded-full bg-[#00249c] max-[1050px]:right-[24px] max-[1050px]:bottom-[24px] max-[1050px]:h-[50px] max-[1050px]:w-[50px] max-[600px]:right-[10px] max-[600px]:bottom-[-398px] max-[600px]:z-[2]" aria-hidden="true">
          <img src="/figma/529d1.svg" width={24} height={24} alt="" className="max-[1050px]:h-[20px] max-[1050px]:w-[20px]" />
        </div>
      </div>
    </section>
  );
}
