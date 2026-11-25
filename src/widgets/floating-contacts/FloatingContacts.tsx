"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { fetchSocialLinks } from "@/shared/api/fetchSocialLinks";
import { getAssetUrl } from "@/shared/api/utils";

const contactIcons = [
  { name: "instagram", icon: "/floating-contacts-icon/ant-design_instagram-filled.svg", title: "Instagram", url: "https://www.instagram.com/uchkun_kg/", order: 1, is_active: true },
  { name: "youtube", icon: "/floating-contacts-icon/akar-icons_youtube-fill.svg", title: "YouTube", url: "https://www.youtube.com/@uchkun_kg", order: 2, is_active: true },
  { name: "whatsapp", icon: "/floating-contacts-icon/Whatsap.svg", title: "WhatsApp", url: "https://wa.me/996706746747", order: 3, is_active: true },
  { name: "telegram", icon: "/floating-contacts-icon/Telegram.svg", title: "Telegram", url: "https://t.me/uchkun_kg", order: 4, is_active: true },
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
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useQuery({
    queryKey: ["social-links", locale],
    queryFn: fetchSocialLinks,
  });
  const links = data
    ? data.results.filter((item) => item.is_active).sort((a, b) => a.order - b.order)
    : contactIcons;

  return (
    <aside aria-label={t("title")} className="fixed bottom-5 right-4 z-[120] flex flex-col items-center gap-3 sm:bottom-7 sm:right-6">
      {isOpen && (
        <div className="flex flex-col gap-1 rounded-full bg-[#092caa] p-2 shadow-lg" aria-label={t("expandedLabel")}>
          {links.map(({ name, title, url, icon }) => (
            <a
              key={name}
              href={url}
              target={url.startsWith("http") ? "_blank" : undefined}
              rel={url.startsWith("http") ? "noreferrer" : undefined}
              aria-label={t("openService", { name: title })}
              title={t("openService", { name: title })}
              className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img src={getAssetUrl(icon) ?? icon} alt="" width={24} height={24} />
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
