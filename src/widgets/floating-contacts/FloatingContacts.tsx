"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const contactIcons = [
  { src: "ant-design_instagram-filled.svg", label: "Instagram", href: "https://www.instagram.com/uchkun_kg/" },
  { src: "akar-icons_youtube-fill.svg", label: "YouTube", href: "https://www.youtube.com/@uchkun_kg" },
  { src: "Telegram.svg", label: "Telegram", href: "https://t.me/uchkun_kg" },
  { src: "Whatsap.svg", label: "WhatsApp", href: "https://wa.me/996706746747" },
] as const;

function MessageIcon({ close = false }: { close?: boolean }) {
  return close ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.76L4 20l1.76-4.25A7.46 7.46 0 0 1 5 11.5a7.5 7.5 0 0 1 15 0Z" />
    </svg>
  );
}

export function FloatingContacts() {
  const t = useTranslations("FloatingContacts");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside aria-label={t("title")} className="fixed bottom-5 right-4 z-[120] flex flex-col items-center gap-3 sm:bottom-7 sm:right-6">
      {isOpen && (
        <div className="flex flex-col gap-1 rounded-full bg-[#092caa] p-2 shadow-lg" aria-label={t("expandedLabel")}>
          {contactIcons.map(({ src, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={t("openService", { name: label })}
              title={t("openService", { name: label })}
              className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img src={`/floating-contacts-icon/${src}`} alt="" width={24} height={24} />
            </a>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-label={isOpen ? t("close") : t("open")}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-[52px] items-center justify-center rounded-full bg-[#092caa] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092caa]"
      >
        <MessageIcon close={isOpen} />
      </button>
    </aside>
  );
}
