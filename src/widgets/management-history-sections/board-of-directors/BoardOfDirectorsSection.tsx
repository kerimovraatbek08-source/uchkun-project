import { FC } from "react";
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

interface BoardOfDirectorsSectionProps {
  isFull?: boolean;
}

export const BoardOfDirectorsSection: FC<BoardOfDirectorsSectionProps> = ({
  isFull = false,
}) => {
  return (
    <section>
      <div className="flex justify-between items-start gap-4 mb-[30px] md:mb-[40px]">
        <div>
          <h2 className="text-[36px] sm:text-[48px] font-semibold text-custom-primary leading-[1.1] tracking-tight">
            Совет <br className="inline md:hidden" /> директоров
          </h2>
          <div className="w-[57px] h-[2px] bg-custom-secondary mt-[12px] md:mt-[16px]"></div>
        </div>

        {isFull ? (
          <a
            href="/management-history"
            className="group flex items-center gap-[10px] sm:gap-[12px] text-[24px] sm:text-[28px] font-semibold text-custom-primary leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
          >
            <svg
              className="w-[25px] h-[25px] sm:w-[33px] sm:h-[33px] transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            <span>Назад</span>
          </a>
        ) : (
          <a
            href="/management-history/board-of-directors"
            className="group flex items-center gap-[10px] text-[24px] sm:text-[28px] font-semibold text-custom-primary leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
          >
            <span>
              Весь <br className="inline sm:hidden" />
              состав
            </span>
            <svg
              className="w-[25px] h-[25px] sm:w-[33px] sm:h-[33px] transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {boardOfDirectors.map((person, index) => (
          <div
            key={person.id}
            className={
              !isFull
                ? `${index === 1 ? "hidden sm:block" : ""} ${index >= 2 ? "hidden lg:block" : ""}`
                : ""
            }
          >
            <PersonCard
              name={person.name}
              role={person.role}
              imageUrl={person.image}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
