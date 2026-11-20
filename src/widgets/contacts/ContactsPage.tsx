"use client";

import { useTranslations } from "next-intl";
import { useContacts } from "@/app/(pages)/contacts/model/useContacts";

const defaultEmail = "info@oaouchkun.kg";
const mapEmbedUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=74.600823%2C42.854872%2C74.628291%2C42.86927&layer=mapnik&marker=42.862071%2C74.614557";
const routeUrl = "https://2gis.kg/bishkek/geo/74.614557,42.862071";

const defaultPhones = [
  { key: "reception", value: "+996 509 808 280", number: "+996509808280" },
  { key: "general", value: "+996 700 099 049", number: "+996700099049" },
  { key: "press", value: "+996 990 070 031", number: "+996990070031" },
] as const;

function ContactIcon({ type }: { type: "pin" | "phone" | "mail" }) {
  const paths = {
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M21 16.5v3a2 2 0 0 1-2.18 2 19.7 19.7 0 0 1-8.6-3.06 19.6 19.6 0 0 1-6.05-6.05A19.7 19.7 0 0 1 1.1 3.76 2 2 0 0 1 3.09 1.6h3a2 2 0 0 1 2 1.72c.13.96.37 1.89.72 2.78a2 2 0 0 1-.45 2.11L7.1 9.46a16 16 0 0 0 6.05 6.05l1.25-1.26a2 2 0 0 1 2.11-.45c.89.35 1.82.59 2.78.72A2 2 0 0 1 21 16.5Z" />
    ),
    mail: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M16 9v5a2 2 0 0 0 4 0v-2a8 8 0 1 0-3 6" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  };

  return (
    <span
      className={`flex size-[40px] shrink-0 items-center justify-center rounded-full ${type === "phone" ? "bg-white text-[#092d9f]" : "bg-[#092caa] text-white"}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths[type]}
      </svg>
    </span>
  );
}

export function ContactsPage() {
  const t = useTranslations("Contacts");
  const { data } = useContacts();
  const address = data?.info?.address || t("defaultAddress");
  const email = data?.info?.email || defaultEmail;
  const apiPhones = (data?.phones ?? [])
    .map((phone, index) => {
      const value = phone.value || phone.phone || phone.number || "";
      if (!value) return null;

      return {
        id: phone.id ?? index,
        name: phone.name || phone.title || phone.label || t("phone"),
        value,
        number: value.replace(/[^\d+]/g, ""),
      };
    })
    .filter((phone) => phone !== null);
  const phones = apiPhones.length
    ? apiPhones
    : defaultPhones.map((phone) => ({
        id: phone.key,
        name: t(phone.key),
        value: phone.value,
        number: phone.number,
      }));

  return (
    <main className="w-full flex-1 bg-[#f7f7f7] text-[#00249c]">
      <div className="mx-auto w-full container px-[16px] pb-[70px] pt-[34px] min-[601px]:px-[30px] min-[601px]:pb-[80px] min-[1100px]:px-[80px]">
        <section
          aria-label={t("contactInfoLabel")}
          className="grid grid-cols-1 gap-[9px] min-[601px]:grid-cols-2 min-[601px]:gap-[13px] min-[1100px]:grid-cols-3 min-[1100px]:gap-[35px]"
        >
          <article className="min-h-[165px] rounded-[8px] bg-gradient-to-b from-white to-[#b5c1e5] px-[20px] py-[20px] min-[601px]:min-h-[175px] min-[601px]:px-[17px] min-[1100px]:min-h-[212px] min-[1100px]:px-[30px] min-[1100px]:py-[26px]">
            <ContactIcon type="pin" />
            <h2 className="mt-[14px] text-[20px] leading-tight font-normal min-[601px]:mt-[9px] min-[1100px]:mt-[17px] min-[1100px]:text-[24px]">
              {t("addressTitle")}
            </h2>
            <p className="mt-[10px] text-[14px] leading-[1.2] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              {t("addressLabel")}: {address}
            </p>
          </article>
          <article className="min-h-[165px] rounded-[8px] bg-gradient-to-b from-[#052ba9] to-[#506bbb] px-[20px] py-[20px] text-white min-[601px]:min-h-[175px] min-[601px]:px-[17px] min-[1100px]:min-h-[212px] min-[1100px]:px-[30px] min-[1100px]:py-[26px]">
            <ContactIcon type="phone" />
            <h2 className="mt-[14px] text-[20px] leading-tight font-normal min-[601px]:mt-[9px] min-[1100px]:mt-[17px] min-[1100px]:text-[24px]">
              {t("phonesTitle")}
            </h2>
            <ul className="mt-[9px] text-[14px] leading-[1.15] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              {phones.map((phone) => (
                <li key={phone.id}>
                  {phone.name}:{" "}
                  <a className="hover:underline" href={`tel:${phone.number}`}>
                    {phone.value}
                  </a>
                </li>
              ))}
            </ul>
          </article>
          <article className="min-h-[165px] rounded-[8px] bg-gradient-to-b from-white to-[#b5c1e5] px-[20px] py-[20px] min-[601px]:col-span-2 min-[601px]:min-h-[175px] min-[601px]:px-[17px] min-[1100px]:col-span-1 min-[1100px]:min-h-[212px] min-[1100px]:px-[30px] min-[1100px]:py-[26px]">
            <ContactIcon type="mail" />
            <h2 className="mt-[14px] text-[20px] leading-tight font-normal min-[601px]:mt-[9px] min-[1100px]:mt-[17px] min-[1100px]:text-[24px]">
              {t("emailTitle")}
            </h2>
            <p className="mt-[10px] text-[14px] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              {t("emailLabel")}{" "}
              <a className="hover:underline" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          </article>
        </section>

        <section
          aria-label={t("mapSectionLabel")}
          className="mt-[40px] flex flex-col overflow-hidden rounded-[8px] min-[601px]:mt-[39px] min-[601px]:flex-row min-[1100px]:mt-[40px]"
        >
          <div className="flex min-h-[222px] flex-col justify-center bg-gradient-to-b from-[#002cae] to-[#4768bd] px-[20px] py-[32px] text-white min-[601px]:min-h-[235px] min-[601px]:min-w-[140px] min-[601px]:w-[31%] min-[601px]:px-[15px] min-[1100px]:min-h-[350px] min-[1100px]:w-[31%] min-[1100px]:px-[30px]">
            <p className="text-[14px] leading-4 uppercase min-[1100px]:text-[16px]">
              {t("ourOffice")}
            </p>
            <h2 className="mt-[13px] max-w-[248px] text-[24px] leading-[1.12] font-normal min-[601px]:text-[18px] min-[1100px]:mt-[20px] min-[1100px]:text-[28px]">
              {t("inBishkek")}
            </h2>
            <p className="mt-[12px] max-w-[248px] text-[14px] leading-[1.25] min-[1100px]:mt-[18px] min-[1100px]:text-[16px]">
              {t("mapDescription")}
            </p>
            <a
              href={routeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[19px] inline-flex min-h-[36px] w-fit items-center justify-center gap-[8px] rounded-[9px] bg-white px-[16px] text-[14px] font-medium text-[#00249c] transition-colors hover:bg-[#e7edff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[1100px]:mt-[24px] min-[1100px]:min-h-[48px] min-[1100px]:px-[24px] min-[1100px]:text-[16px]"
            >
              <span className="min-[601px]:hidden min-[1100px]:inline">
                {t("openMap")}
              </span>
              <span className="hidden min-[601px]:inline min-[1100px]:hidden">
                {t("viewRoute")}
              </span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="h-[280px] min-w-0 flex-1 bg-[#eeeade] min-[601px]:h-[235px] min-[1100px]:h-[350px]">
            <iframe
              title={t("mapFrameTitle")}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
