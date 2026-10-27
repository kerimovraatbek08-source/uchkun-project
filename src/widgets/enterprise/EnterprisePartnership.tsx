import Image from "next/image";
import { GlobeIcon, HandshakeIcon, ShieldCheckIcon } from "./PartnershipIcons";

const partnershipItems = [
  { Icon: GlobeIcon, text: "Партнёрские связи с зарубежными компаниями" },
  { Icon: HandshakeIcon, text: "Обмен опытом и технологиями" },
  { Icon: ShieldCheckIcon, text: "Развитие производственных компетенций" },
] as const;

export function EnterprisePartnership() {
  return (
    <section className="mt-8 grid gap-8 min-[640px]:mt-[52px] lg:mt-20 lg:grid-cols-[minmax(0,1fr)_534px] lg:items-start lg:gap-[60px]" aria-labelledby="enterprise-partnership-title">
      <div>
        <h2 id="enterprise-partnership-title" className="text-[20px] font-semibold leading-[1.1] text-[#002aa5] after:mt-3 after:block after:h-[1px] after:w-[36px] after:bg-[#d39e3d] after:content-[''] min-[640px]:text-[22px] min-[640px]:after:w-[48px] min-[1024px]:whitespace-nowrap min-[1024px]:text-[48px] min-[1024px]:after:mt-[23px] min-[1024px]:after:h-[2px] min-[1024px]:after:w-[71px]">Международное партнёрство</h2>
        <p className="mt-4 max-w-[760px] text-[12px] leading-[1.18] text-[#252525] min-[640px]:mt-5 min-[640px]:text-[16px] min-[1024px]:mt-7 min-[1024px]:text-[28px]">Предприятие развивает международное сотрудничество в сфере защищённой полиграфической продукции, обмена производственным опытом и внедрения современных технологий.</p>
        <div className="mt-5 grid gap-3 min-[640px]:mt-[30px] min-[640px]:grid-cols-3 min-[640px]:gap-0 min-[1024px]:mt-[43px]">
          {partnershipItems.map((item, index) => (
            <div className={`flex min-h-[32px] items-start gap-2 px-0 min-[640px]:block min-[640px]:min-h-[92px] min-[640px]:px-4 min-[1024px]:min-h-[145px] min-[1024px]:px-12 min-[1024px]:first:pl-0 ${index ? "min-[640px]:border-l min-[640px]:border-[#d39e3d] min-[1024px]:border-l-2" : ""}`} key={item.text}>
              <item.Icon className="h-8 w-8 shrink-0 text-[#002aa5] min-[640px]:h-[30px] min-[640px]:w-[30px] min-[1024px]:h-[54px] min-[1024px]:w-[54px]" />
              <p className="max-w-none text-[10px] leading-[1.2] text-[#252525] min-[640px]:mt-[9px] min-[640px]:max-w-[120px] min-[640px]:text-[11px] min-[1024px]:mt-[13px] min-[1024px]:max-w-[180px] min-[1024px]:text-[20px]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <figure className="relative mt-2 min-h-[240px] overflow-hidden rounded-[12px] min-[640px]:mt-0 min-[1024px]:h-[425px] min-[1024px]:min-h-0">
        <Image src="/figma/f4f74.png" alt="Международное партнёрство" fill sizes="(min-width: 1100px) 534px, 100vw" className="object-cover" />
      </figure>
    </section>
  );
}
