import Image from "next/image";
import type { SecurityPrintingFeature } from "./api/fetchSecurityPrinting";
import {
  ShieldCheckIcon,
  DiamondQualityIcon,
  GlobeStabilityIcon,
} from "./SecurityPrintingIcons";

interface SecurityPrintingBottomProps {
  title?: string;
  description?: string;
  benefits: SecurityPrintingFeature[];
}

function renderBenefitIcon(title: string, iconUrl?: string | null) {
  if (iconUrl && !iconUrl.includes("Group_") && (iconUrl.endsWith(".svg") || iconUrl.includes("/custom/"))) {
    return (
      <Image
        src={iconUrl}
        alt=""
        width={36}
        height={36}
        className="h-full w-full object-contain"
      />
    );
  }

  const t = title.toLowerCase();
  if (t.includes("безопасн")) {
    return <ShieldCheckIcon className="w-8 h-8 text-[#00249C]" />;
  }
  if (t.includes("качеств")) {
    return <DiamondQualityIcon className="w-8 h-8 text-[#00249C]" />;
  }
  if (t.includes("стабильн")) {
    return <GlobeStabilityIcon className="w-8 h-8 text-[#00249C]" />;
  }
  return <ShieldCheckIcon className="w-8 h-8 text-[#00249C]" />;
}

export function SecurityPrintingBottom({
  title,
  description,
  benefits,
}: SecurityPrintingBottomProps) {
  if (!title && !description && benefits.length === 0) return null;

  return (
    <section className="w-full bg-gradient-to-r from-[#00249C] to-[#385bb7] mb-[100px] py-12 text-white sm:py-16 lg:min-h-[257px] lg:py-16">
      <div className="container mx-auto flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="w-full lg:max-w-[36%]">
          {title && (
            <h2 className="max-w-[440px] text-2xl font-normal leading-[1.2] sm:text-[28px]">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-white/90">
              {description}
            </p>
          )}
        </div>

        {benefits.length > 0 && (
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 lg:w-[62%] lg:gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="flex items-center gap-4">
                <div className="flex h-[61px] w-[61px] shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-sm">
                  {renderBenefitIcon(benefit.title, benefit.icon)}
                </div>
                <span className="text-base font-medium sm:text-lg">
                  {benefit.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
