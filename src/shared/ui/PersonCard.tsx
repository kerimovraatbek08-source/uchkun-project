import Image from "next/image";

interface PersonCardProps {
  name: string;
  role: string;
  imageUrl: string;
}

export const PersonCard = ({ name, role, imageUrl }: PersonCardProps) => {
  return (
    <div className="relative w-full aspect-[352/481] lg:aspect-[302/436] rounded-[15px] overflow-hidden group bg-gray-100">
      <Image
        src={imageUrl}
        alt={name}
        fill
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1E]/[0.29] via-[#00249C]/30 to-[#00249C]/85 to-100%" />

      <div className="absolute bottom-[25px] left-[24px] flex flex-col gap-[13px] z-10 pr-[20px]">
        <h3 className="text-[28px] lg:text-[24px] font-normal text-white leading-[1.2] max-w-[220px] lg:max-w-[185px]">
          {name}
        </h3>

        <p className="text-[18px] font-light text-white leading-none">{role}</p>
      </div>
    </div>
  );
};
