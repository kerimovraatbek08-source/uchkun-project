const address = "Кыргызская Республика, г. Бишкек, ул. С. Ибраимова, 24/5";
const mapEmbedUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=74.600823%2C42.854872%2C74.628291%2C42.86927&layer=mapnik&marker=42.862071%2C74.614557";
const routeUrl = "https://2gis.kg/bishkek/geo/74.614557,42.862071";

const phones = [
  { name: "Приемная", value: "+996 509 808 280", number: "+996509808280" },
  { name: "Общий отдел", value: "+996 700 099 049", number: "+996700099049" },
  { name: "Пресса", value: "+996 990 070 031", number: "+996990070031" },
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
  return (
    <main className="w-full flex-1 bg-[#f7f7f7] text-[#00249c]">
      <section
        className="relative min-h-[302px] overflow-hidden bg-[#09234d] bg-cover bg-center text-white min-[601px]:min-h-[390px] min-[1100px]:min-h-[560px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(1, 27, 55, 0.93) 0%, rgba(1, 27, 55, 0.55) 42%, rgba(1, 27, 55, 0.12) 100%), url('/figma/ce9aa.png')",
        }}
      />
      <div className="mx-auto w-full container px-[16px] pb-[70px] pt-[34px] min-[601px]:px-[30px] min-[601px]:pb-[80px] min-[1100px]:px-[80px]">
        <section
          aria-label="Контактная информация"
          className="grid grid-cols-1 gap-[9px] min-[601px]:grid-cols-2 min-[601px]:gap-[13px] min-[1100px]:grid-cols-3 min-[1100px]:gap-[35px]"
        >
          <article className="min-h-[165px] rounded-[8px] bg-gradient-to-b from-white to-[#b5c1e5] px-[20px] py-[20px] min-[601px]:min-h-[175px] min-[601px]:px-[17px] min-[1100px]:min-h-[212px] min-[1100px]:px-[30px] min-[1100px]:py-[26px]">
            <ContactIcon type="pin" />
            <h2 className="mt-[14px] text-[20px] leading-tight font-normal min-[601px]:mt-[9px] min-[1100px]:mt-[17px] min-[1100px]:text-[24px]">
              Адрес офиса
            </h2>
            <p className="mt-[10px] text-[14px] leading-[1.2] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              Адрес: {address}
            </p>
          </article>
          <article className="min-h-[165px] rounded-[8px] bg-gradient-to-b from-[#052ba9] to-[#506bbb] px-[20px] py-[20px] text-white min-[601px]:min-h-[175px] min-[601px]:px-[17px] min-[1100px]:min-h-[212px] min-[1100px]:px-[30px] min-[1100px]:py-[26px]">
            <ContactIcon type="phone" />
            <h2 className="mt-[14px] text-[20px] leading-tight font-normal min-[601px]:mt-[9px] min-[1100px]:mt-[17px] min-[1100px]:text-[24px]">
              Телефоны
            </h2>
            <ul className="mt-[9px] text-[14px] leading-[1.15] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              {phones.map((phone) => (
                <li key={phone.name}>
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
              Электронная почта
            </h2>
            <p className="mt-[10px] text-[14px] min-[1100px]:mt-[12px] min-[1100px]:text-[16px]">
              E-mail:{" "}
              <a className="hover:underline" href="mailto:info@oaouchkun.kg">
                info@oaouchkun.kg
              </a>
            </p>
          </article>
        </section>

        <section
          aria-label="Расположение нашего офиса"
          className="mt-[40px] flex flex-col overflow-hidden rounded-[8px] min-[601px]:mt-[39px] min-[601px]:flex-row min-[1100px]:mt-[40px]"
        >
          <div className="flex min-h-[222px] flex-col justify-center bg-gradient-to-b from-[#002cae] to-[#4768bd] px-[20px] py-[32px] text-white min-[601px]:min-h-[235px] min-[601px]:min-w-[140px] min-[601px]:w-[31%] min-[601px]:px-[15px] min-[1100px]:min-h-[350px] min-[1100px]:w-[31%] min-[1100px]:px-[30px]">
            <p className="text-[14px] leading-4 uppercase min-[1100px]:text-[16px]">
              Наш офис
            </p>
            <h2 className="mt-[13px] max-w-[248px] text-[24px] leading-[1.12] font-normal min-[601px]:text-[18px] min-[1100px]:mt-[20px] min-[1100px]:text-[28px]">
              Мы находимся в Бишкеке
            </h2>
            <p className="mt-[12px] max-w-[248px] text-[14px] leading-[1.25] min-[1100px]:mt-[18px] min-[1100px]:text-[16px]">
              Вы можете посетить нас лично или связаться любым удобным способом.
            </p>
            <a
              href={routeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[19px] inline-flex min-h-[36px] w-fit items-center justify-center gap-[8px] rounded-[9px] bg-white px-[16px] text-[14px] font-medium text-[#00249c] transition-colors hover:bg-[#e7edff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[1100px]:mt-[24px] min-[1100px]:min-h-[48px] min-[1100px]:px-[24px] min-[1100px]:text-[16px]"
            >
              <span className="min-[601px]:hidden min-[1100px]:inline">
                Открыть в 2GIS
              </span>
              <span className="hidden min-[601px]:inline min-[1100px]:hidden">
                Посмотреть маршрут
              </span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="h-[280px] min-w-0 flex-1 bg-[#eeeade] min-[601px]:h-[235px] min-[1100px]:h-[350px]">
            <iframe
              title="Карта офиса ОАО «Учкун» в Бишкеке"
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
