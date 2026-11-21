"use client"

import { useMarking } from "@/app/(pages)/marking/model/useMarking";

function renderPlateIcon(title: string, index: number, iconUrl?: string | null) {
    if (iconUrl && !iconUrl.includes("Rectangle_") && (iconUrl.endsWith(".svg") || iconUrl.includes("/custom/"))) {
        return (
            <img
                src={iconUrl}
                alt={title}
                className="w-[37px] h-[37px] object-contain"
            />
        );
    }

    const t = title.toLowerCase();
    if (index === 0 || t.includes("штамповк") || t.includes("изготовлен")) {
        // Arrow up-right inside square
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-[35px] h-[35px]">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
            </svg>
        );
    }
    if (index === 1 || t.includes("персонализац") || t.includes("буквен")) {
        // Bold letter 'A'
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-[35px] h-[35px]">
                <path d="M5 19L12 5L19 19" />
                <line x1="7.5" y1="14" x2="16.5" y2="14" />
            </svg>
        );
    }
    // Shield with checkmark
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-[35px] h-[35px]">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 11 14 15 10" />
        </svg>
    );
}

export const Crafting = () => {
    const { data } = useMarking();

    return (
        <div className="container flex flex-col xl:my-[80px] my-[60px]">
            <div>
                <h2 className="max-w-[885px] xl:text-[48px] md:text-[36px] text-[32px] font-[600] text-[#00249C]">
                    {data?.plates.title}
                </h2>
                <p className="xl:w-[782px] md:w-[681px] text-[20px] font-[400] text-[#1E1E1E] m-[30px_0] text-base/[25px]">
                    {data?.plates.description}
                </p>
            </div>
            <div className="grid xl:grid-cols-[1fr_1fr_1fr] xl:gap-[24px] sm:gap-[10px] gap-[20px]">
                {data?.plates.features.map((feature, index) => (
                    <div
                        key={feature.id}
                        className={`
                            xl:max-w-[411px] sm:w-[100%] md:h-[363px] h-auto border-2 border-[#00249C] rounded-[15px] p-[30px] flex flex-col xl:gap-[50px] gap-[42px]
                            ${index === 0 ?
                                "col-start-1 row-start-1" : index === 1 ?
                                "xl:col-start-2 xl:row-start-1 xl:col-span-1 sm:col-start-1 sm:row-start-2 sm:col-span-3 col-start-1 row-start-3 col-span-1" :
                                "sm:col-start-3 sm:row-start-1 col-start-1 row-start-2"
                            }`}
                    >
                        <div className="md:w-[74px] w-[62px] md:h-[74px] h-[62px] bg-[#00249C] rounded-[10px] flex justify-center items-center xl:mt-[30px] mt-[20px]">
                            {renderPlateIcon(feature.title, index, feature.icon)}
                        </div>
                        <h4 className="xl:text-[28px] sm:text-[23.78px] font-[500] text-[#00249C] text-base/[35px]">
                            {feature.title}
                        </h4>
                    </div>
                ))}
            </div>
        </div>
    )
}
