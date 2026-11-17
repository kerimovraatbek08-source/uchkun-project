import Image from "next/image";
import type { SecurityPrintingFeature } from "./api/fetchSecurityPrinting";

interface SecurityPrintingBottomProps {
  title?: string;
  description?: string;
  benefits: SecurityPrintingFeature[];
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
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 lg:w-[62%] lg:gap-4">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-3 sm:h-14 sm:w-14">
                  {benefit.icon ? (
                    <Image
                      src={benefit.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span aria-hidden="true" className="text-lg font-semibold text-[#00249C]">
                      {benefit.title.slice(0, 1)}
                    </span>
                  )}
                </div>
                <span className="text-sm font-medium sm:text-base">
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
