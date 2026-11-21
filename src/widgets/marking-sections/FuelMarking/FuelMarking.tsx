"use client"

import { useMarking } from "@/app/(pages)/marking/model/useMarking";

function renderFuelIcon(title: string, index: number, iconUrl?: string | null) {
    if (iconUrl && !iconUrl.includes("Rectangle_") && (iconUrl.endsWith(".svg") || iconUrl.includes("/custom/"))) {
        return (
            <img
                src={iconUrl}
                alt={title}
                className="w-[31px] h-[35px] object-contain"
            />
        );
    }

    const t = title.toLowerCase();
    if (index === 0 || t.includes("прозрачн") || t.includes("рынк") || t.includes("гсм") || t.includes("контрол")) {
        // Fuel pump / fuel drop
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="#00249C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[30px] h-[30px]">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
        );
    }
    if (index === 1 || t.includes("цел") || t.includes("задач") || t.includes("отслеживан")) {
        // Target / bullseye
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="#00249C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[30px] h-[30px]">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
            </svg>
        );
    }
    if (index === 2 || t.includes("техническ") || t.includes("оснащен") || t.includes("фальсификат")) {
        // Technical / camera / chip
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="#00249C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[30px] h-[30px]">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        );
    }
    if (index === 3 || t.includes("преимуществ") || t.includes("результат")) {
        // Star / award
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="#00249C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[30px] h-[30px]">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        );
    }
    // Handshake / partnership
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#00249C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[30px] h-[30px]">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    );
}

export const FuelMarking = () => {
    const { data } = useMarking();

    return (
        <>
            <div className="container flex flex-col xl:my-[80px] my-[60px]">
                <div className="mb-[40px]">
                    <h2 className="xl:text-[48px] md:text-[36px] text-[32px] font-[600] text-[#00249C] pb-[25px]">
                        {data?.fuel.title}
                    </h2>
                    <p className="max-w-[589px] text-[20px] font-[400] text-[#1E1E1E]">
                        {data?.fuel.description}
                    </p>
                </div>
            </div >
            <div className="bg-gradient-to-r from-[#00249C] from-40% to-[#478DFF] mb-[80px]">
                <div className="container xl:p-[90px_0] sm:p-[70px_0] p-[40px_0]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-[25px] md:gap-[40px] gap-[30px]">
                        {data?.fuel.features.map((feature, index) => (
                            <div
                                key={feature.id ?? index}
                                className="
                                xl:max-w-[243px] 
                                max-w-[80%]
                                min-h-auto
                                flex 
                                flex-col 
                                gap-[37.5px] 
                                xl:m-initial
                                mx-auto
                            "
                            >
                                <div className="flex items-center gap-[10px] xl:w-auto md:w-[calc(50%-10px)]">
                                    <div className="min-w-[61px] min-h-[61px] bg-[#fff] rounded-[10px] flex justify-center items-center shadow-sm">
                                        {renderFuelIcon(feature.title, index, feature.icon)}
                                    </div>
                                    <h4 className="text-[20px] font-[600] text-[#fff]">
                                        {feature.title}
                                    </h4>
                                </div>
                                <div>
                                    <p className="text-[16px] font-[400] text-[#fff]">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
