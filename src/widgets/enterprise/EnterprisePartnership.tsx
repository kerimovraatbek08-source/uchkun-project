import Image from "next/image";
import { GlobeIcon, HandshakeIcon, ShieldCheckIcon } from "./PartnershipIcons";

const partnershipItems = [
  { Icon: GlobeIcon, text: "Партнёрские связи с зарубежными компаниями" },
  { Icon: HandshakeIcon, text: "Обмен опытом и технологиями" },
  { Icon: ShieldCheckIcon, text: "Развитие производственных компетенций" },
] as const;

export function EnterprisePartnership() {
  return (
    <section 
      className="mt-8 grid gap-8 sm:mt-[52px] lg:mt-20 lg:grid-cols-[minmax(0,1fr)_534px] lg:items-start lg:gap-[60px]" 
      aria-labelledby="enterprise-partnership-title"
    >
      <div>
        <h2 
          id="enterprise-partnership-title" 
          className="text-[20px] font-semibold leading-[1.1] text-[#002aa5] after:mt-3 after:block after:h-[1px] after:w-[36px] after:bg-[#d39e3d] after:content-[''] sm:text-[22px] sm:after:w-[48px] lg:text-[48px] lg:after:mt-[23px] lg:after:h-[2px] lg:after:w-[71px]"
        >
          Международное партнёрство
        </h2>
        
        <p className="mt-4 max-w-[760px] text-[12px] leading-[1.18] text-[#252525] sm:mt-5 sm:text-[16px] lg:mt-7 lg:text-[28px]">
          Предприятие развивает международное сотрудничество в сфере защищённой полиграфической продукции, обмена производственным опытом и внедрения современных технологий.
        </p>

        {/* На мобильных и планшетах элементы идут друг за другом, 3 колонки включаются только на lg (от 1024px) */}
        <div className="mt-6 grid gap-6 sm:mt-8 lg:mt-[43px] lg:grid-cols-3 lg:gap-0">
          {partnershipItems.map((item, index) => (
            <div 
              className={`flex items-start gap-4 lg:block lg:min-h-[145px] ${
                index 
                  ? "lg:border-l lg:border-[#d39e3d] lg:pl-6 xl:pl-10 lg:border-l-2" 
                  : "lg:pr-4"
              }`} 
              key={item.text}
            >
              <item.Icon className="h-8 w-8 shrink-0 text-[#002aa5] sm:h-10 sm:w-10 lg:h-[54px] lg:w-[54px]" />
              <p className="text-[13px] leading-[1.3] text-[#252525] sm:text-[15px] lg:mt-[13px] lg:text-[20px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <figure className="relative mt-2 min-h-[240px] overflow-hidden rounded-[12px] sm:mt-0 lg:h-[425px]">
        <Image 
          src="/figma/f4f74.png" 
          alt="Международное партнёрство" 
          fill 
          sizes="(min-width: 1024px) 534px, 100vw" 
          className="object-cover" 
        />
      </figure>
    </section>
  );
}