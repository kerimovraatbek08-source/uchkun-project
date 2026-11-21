import Image from "next/image";
import Link from "next/link";
import type { AboutResponse } from "@/shared/api/fetchAbout";
import { useTranslations } from "next-intl";
import { getAssetUrl } from "@/shared/api/utils";

const directions = [
  { number: "01", key: "direction1", image: "/figma/a30a3.png" },
  { number: "02", key: "direction2", image: "/figma/19bf5.png" },
  { number: "03", key: "direction3", image: "/figma/af16e.png" },
  { number: "04", key: "direction4", image: "/figma/bc62e.png" },
  { number: "05", key: "direction5", image: "/figma/e7f71.png" },
  { number: "06", key: "direction6", image: "/figma/0983d.png" },
] as const;

const directionRoutes = [
  "/security-printing",
  "/marking",
  "/priting",
  "/document",
] as const;

type EnterpriseDirectionsProps = { activities?: AboutResponse["activities"] };

export function EnterpriseDirections({ activities }: EnterpriseDirectionsProps) {
  const t = useTranslations("Enterprise");
  const items = activities?.items?.length ? activities.items : directions.map((item) => ({ id: Number(item.number), number: item.number, title: t(item.key), description: t("directionDescription"), image: item.image }));
  return (
    <section className="mt-8 min-[640px]:mt-[52px] min-[1024px]:mt-[84px]" aria-labelledby="enterprise-directions-title">
      <h2 id="enterprise-directions-title" className="text-[20px] font-semibold leading-[1.1] text-[#002aa5] after:mt-3 after:block after:h-[1px] after:w-[36px] after:bg-[#d39e3d] after:content-[''] min-[640px]:text-[22px] min-[640px]:after:w-[48px] min-[1024px]:text-[48px] min-[1024px]:after:mt-[23px] min-[1024px]:after:h-[2px] min-[1024px]:after:w-[71px]">{activities?.title ?? t("directionsTitle")}</h2>
      <div className="mt-5 grid grid-cols-1 gap-3 min-[640px]:mt-[32px] min-[640px]:grid-cols-2 min-[640px]:gap-3 min-[1024px]:mt-[56px] min-[1024px]:grid-cols-3 min-[1024px]:gap-8">
        {items.map((item, index) => (
          <Link href={directionRoutes[index] ?? "/document"} aria-label={item.title} className="block rounded-[6px] border border-[#0034bf] p-2 transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0034bf] min-[640px]:rounded-[8px] min-[640px]:p-2 min-[1024px]:rounded-[10px] min-[1024px]:p-[15px]" key={item.id}>
            <div className="relative aspect-[382/155] overflow-hidden rounded-[10px]">
              {item.image ? <img src={getAssetUrl(item.image) ?? directions[index % directions.length].image} alt={item.title} className="h-full w-full object-cover" /> : <Image src={directions[index % directions.length].image} alt={item.title} fill sizes="(min-width: 1100px) 382px, (min-width: 760px) 45vw, 100vw" className="object-cover" />}
            </div>
            <div className="mt-2 flex items-baseline gap-[5px] min-[1024px]:mt-[14px] min-[1024px]:gap-[10px]">
              <span className="border-r border-[#d39e3d] pr-[5px] text-[9px] leading-none text-[#cf9838] min-[1024px]:border-r-2 min-[1024px]:pr-[10px] min-[1024px]:text-[16px]">{item.number}</span>
              <h3 className="text-[10px] font-semibold leading-[1.1] text-[#002aa5] min-[1024px]:text-[20px]">{item.title}</h3>
            </div>
            <p className="mt-[5px] text-[8px] leading-[1.15] text-[#1d1d1d] min-[1024px]:mt-[10px] min-[1024px]:text-[16px] min-[1024px]:leading-[1.22]">{item.description}</p>
          </Link>
          ))}
      </div>
    </section>
  );
}
