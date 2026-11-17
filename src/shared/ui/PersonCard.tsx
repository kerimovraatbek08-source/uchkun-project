"use client";

import { useState } from "react";
import Image from "next/image";

interface PersonCardProps {
  name: string;
  role: string;
  imageUrl: string;
}

export const PersonCard = ({ name, role, imageUrl }: PersonCardProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const currentSrc =
    failedSrc === imageUrl || !imageUrl ? "/Директор.png" : imageUrl;

  return (
    <div className="relative w-full mx-auto max-w-[340px] sm:max-w-[380px] lg:max-w-none aspect-[352/481] lg:aspect-[302/436] rounded-[15px] overflow-hidden group bg-custom-gray4">
      <Image
        src={currentSrc}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        onError={() => setFailedSrc(imageUrl)}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />

      {/* Градиент */}
      <div className="absolute inset-0 bg-gradient-to-b from-custom-blue2/[0.29] via-custom-primary/30 to-custom-primary/85 to-100%" />

      <div className="absolute inset-x-0 bottom-0 p-[16px] xl:p-[24px] flex flex-col gap-[6px] xl:gap-[12px] z-10">
        <h3 className="text-[20px] sm:text-[22px] lg:text-[18px] xl:text-[24px] font-normal text-custom-grayBlue leading-[1.15] tracking-tight">
          {name}
        </h3>

        <p className="text-[14px] lg:text-[13px] xl:text-[18px] font-light text-custom-grayBlue leading-none">
          {role}
        </p>
      </div>
    </div>
  );
};
