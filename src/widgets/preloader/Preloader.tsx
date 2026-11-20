"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export function Preloader() {
  const t = useTranslations("Common");
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 60);

    return () => {
      clearInterval(interval);
      // Also release the lock if navigation/unmount happens before the
      // preloader's completion timer fires.
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const fadeTimer = setTimeout(() => setIsFading(true), 200);

      const hideTimer = setTimeout(() => {
        setIsVisible(false);
        document.body.style.overflow = "";
      }, 900);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-white transition-opacity duration-700 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute z-20 top-[-70px] left-[-25px] md:top-[-50px] md:left-0">
        <svg
          className="w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] rotate-180 text-[#00249C]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M 0 400 A 340 300 0 0 1 300 -15"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="80" cy="67" r="8" fill="#3367D6" />
        </svg>
      </div>

      <div>
        <div className="pointer-events-none absolute z-20 -top-[600px] -right-[350px] md:top-[-580px] md:-right-[250px] lg:-top-[450px] lg:-right-[250px]">
          <div className="w-[690px] h-[690px] rounded-full bg-[#00249C33]" />
        </div>
        <div className="pointer-events-none absolute z-20 -top-[440px] -right-[520px] md:-top-[420px] md:-right-[470px] lg:-top-[150px] lg:-right-[480px]">
          <div className="w-[661px] h-[661px] rounded-full bg-[#00249C99] opacity-90" />
        </div>
      </div>

      <div>
        <div className="pointer-events-none absolute z-20 -bottom-[450px] -left-[550px] md:-bottom-[450px] md:-left-[450px] lg:-bottom-[300px] lg:-left-[480px]">
          <div className="w-[690px] h-[690px] rounded-full bg-[#00249C33]" />
        </div>
        <div className="pointer-events-none absolute z-20 -bottom-[580px] -left-[350px] md:-bottom-[570px] md:-left-[200px] lg:-bottom-[550px] lg:-left-[200px]">
          <div className="w-[661px] h-[661px] rounded-full bg-[#00249C99] opacity-90" />
        </div>
      </div>

      <div className="pointer-events-none absolute z-20 -bottom-[16px] right-0">
        <svg
          className="w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] rotate-10 text-[#00249C]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M 35 400 A 320 320 0 0 1 400 30"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="115" cy="130" r="8" fill="#3367D6" />
        </svg>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center w-[130px] h-[130px] md:w-[154px] md:h-[154px] lg:w-[220px] lg:h-[220px]">
          <div className="pointer-events-none absolute z-0 flex items-center justify-center w-[355px] h-[355px] md:w-[420px] md:h-[420px] lg:w-[600px] lg:h-[600px]">
            <Image
              src="/кргу.gif"
              alt="Loading..."
              width={600}
              height={600}
              unoptimized
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          <div
            className="pointer-events-none absolute z-30 animate-spin -inset-[6px] md:-inset-[7px] lg:-inset-[10px]"
            style={{ animationDuration: "2.5s", animationDirection: "reverse" }}
          >
            <svg
              className="w-full h-full text-[#00249C]"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="260"
                strokeDashoffset="65"
                strokeLinecap="round"
              />
              <circle cx="94" cy="50" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="relative z-30 mt-[10px] text-center">
          <div className="text-[26px] md:text-[30px] lg:text-[40px] font-semibold text-[#00249C]">
            {Math.min(progress, 100)}%
          </div>
          <div className="text-[22px] md:text-[24px] lg:text-[32px] font-medium text-[#00249C]">
            {t("loading")}
          </div>
        </div>
      </div>
    </div>
  );
}
