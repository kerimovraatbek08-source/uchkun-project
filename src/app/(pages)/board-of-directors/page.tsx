import { PageHero } from "@/shared/ui/PageHero";
import { PersonCard } from "@/shared/ui/PersonCard";

const boardOfDirectors = [
  {
    id: 1,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 2,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 3,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
  {
    id: 4,
    name: "Петрова Елена Викторовна",
    role: "независимый директор",
    image: "/Директор.png",
  },
];

export default function BoardOfDirectorsPage() {
  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={
          <>
            Совет <br /> директоров
          </>
        }
        description="Руководство, структура управления и ключевые этапы развития предприятия"
        bgImage="/Фон.png"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[80px] mt-[60px] md:mt-[40px]">
        <section>
          <div className="mb-[30px] md:mb-[40px]">
            <h2 className="text-[48px] max-[425px]:text-[36px] font-semibold text-[#00249C] leading-[1.1] tracking-tight">
              Совет <br className="hidden max-md:inline" /> директоров
            </h2>
            <div className="w-[57px] h-[2px] bg-[#CB9A42] mt-[12px] md:mt-[16px]"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {boardOfDirectors.map((person) => (
              <PersonCard
                key={person.id}
                name={person.name}
                role={person.role}
                imageUrl={person.image}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
