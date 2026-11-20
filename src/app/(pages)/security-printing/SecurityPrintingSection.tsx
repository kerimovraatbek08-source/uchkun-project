import Image from "next/image";
import type { SecurityPrintingFeature } from "./api/fetchSecurityPrinting";

interface SecurityPrintingSectionProps {
  title?: string;
  description?: string;
  image?: string | null;
  features?: SecurityPrintingFeature[];
  imageFirst?: boolean;
}

export function SecurityPrintingSection({
  title,
  description,
  image,
  features = [],
  imageFirst = false,
}: SecurityPrintingSectionProps) {
  return (
    <section className="w-full py-12 md:py-20">
      <div className="container mx-auto grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div
          className={`relative aspect-[700/399] w-full overflow-hidden rounded-xl ${
            imageFirst ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {image ? (
            <Image
              src={image}
              alt={title ?? ""}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-[#e8edf5]" />
          )}
        </div>

        <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
          {title && (
            <h2 className="text-2xl font-normal leading-snug text-[#00249C] sm:text-3xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-4 text-sm leading-relaxed text-black sm:text-base">
              {description}
            </p>
          )}

          <div
            className={`mt-8 grid gap-6 ${
              features.length > 2 ? "sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {features.map((feature) => (
              <article key={feature.id} className="flex min-w-0 items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00249C] p-3 sm:h-14 sm:w-14">
                  {feature.icon ? (
                    <Image
                      src={feature.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span aria-hidden="true" className="text-lg font-semibold text-white">
                      {feature.title.slice(0, 1)}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium leading-tight text-[#00249C]">
                    {feature.title}
                  </h3>
                  {feature.description && (
                    <p className="mt-1 text-sm leading-relaxed text-black">
                      {feature.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
