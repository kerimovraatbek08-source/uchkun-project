"use client" //В пизду все переделывать...

import { useMarking } from "@/app/(pages)/marking/model/useMarking";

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
                    <div className={`grid xl:gap-[25px] md:gap-[65px] gap-[45px] xl:grid-cols-${data?.fuel.features.length} sm:grid-cols-2 grid-cols-1`}>
                        {data?.fuel.features.map((feature, index) => (
                            <div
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
                                    <div className="min-w-[61px] min-h-[61px] bg-[#fff] rounded-[10px] flex justify-center items-center">
                                        <img
                                            src={feature.icon}
                                            alt={feature.title}
                                            className="w-[31px] h-[35px]"
                                        />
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