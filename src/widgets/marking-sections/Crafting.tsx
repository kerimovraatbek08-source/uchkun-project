

export const Crafting = () => {
    return (
        <div className="container flex flex-col xl:my-[80px] my-[60px]">
            <div>
                <h2 className="max-w-[885px] xl:text-[48px] md:text-[36px] text-[32px] font-[600] text-[#00249C]">
                    Изготовление государственных регистрационных номерных знаков
                </h2>
                <p className="xl:w-[782px] md:w-[681px] text-[20px] font-[400] text-[#1E1E1E] m-[30px_0] text-base/[25px]">
                    Открытое акционерное общество «Учкун» является уполномоченным предприятием, осуществляющим изготовление государственных регистрационных номерных знаков для транспортных средств на территории Кыргызской Республики. Эта деятельность занимает важное место в рамках работы по модернизации государственных услуг и повышению прозрачности в транспортной сфере страны.
                </p>
            </div>
            <div className="grid xl:grid-cols-[1fr_1fr_1fr] xl:gap-[24px] sm:gap-[10px] gap-[20px]">
                <div
                    className="
                                xl:max-w-[411px] 
                                sm:w-[100%]
                                md:h-[363px] 
                                h-auto
                                border-2 
                                border-[#00249C] 
                                rounded-[15px] 
                                p-[30px] 
                                flex 
                                flex-col 
                                xl:gap-[50px]
                                gap-[42px]
                                col-start-1
                                row-start-1
                            "
                >
                    <div className="md:w-[74px] w-[62px] md:h-[74px] h-[62px] bg-[#00249C] rounded-[10px] flex justify-center items-center xl:mt-[30px] mt-[20px]">
                        <img
                            src="/craft.png"
                            alt="craft"
                            className="w-[37px] h-[37px]"
                        />
                    </div>
                    <h4 className="xl:text-[28px] sm:text-[23.78px] font-[500] text-[#00249C] text-base/[35px]">
                        Изготовление и штамповка металлических пластин
                    </h4>
                </div>
                <div
                    className="
                                xl:max-w-[411px] 
                                sm:w-[100%]
                                md:h-[363px] 
                                h-auto
                                border-2 
                                border-[#00249C] 
                                rounded-[15px] 
                                p-[30px] 
                                flex 
                                flex-col 
                                xl:gap-[50px]
                                gap-[42px]
                                xl:col-start-2
                                xl:row-start-1
                                xl:col-span-1
                                sm:col-start-1
                                sm:row-start-2
                                sm:col-span-3
                                col-start-1
                                row-start-3
                                col-span-1
                            "
                >
                    <div className="md:w-[74px] w-[62px] md:h-[74px] h-[62px] bg-[#00249C] rounded-[10px] flex justify-center items-center xl:mt-[30px] mt-[20px]">
                        <h3 className="text-[40px] text-[#fff] font-[600]">A</h3>
                    </div>
                    <h4 className="xl:text-[28px] sm:text-[23.78px] font-[500] text-[#00249C] text-base/[35px] md:mb-0 sm:mb-[30px]">
                        Персонализация знаков — нанесение буквенно-цифровых кодов и символов
                    </h4>
                </div>
                <div
                    className="
                                xl:max-w-[411px] 
                                sm:w-[100%]
                                md:h-[363px] 
                                h-auto
                                border-2 
                                border-[#00249C] 
                                rounded-[15px] 
                                p-[30px] 
                                flex 
                                flex-col 
                                xl:gap-[50px]
                                gap-[42px]
                                sm:col-start-3
                                sm:row-start-1
                                col-start-1
                                row-start-2
                            "
                >
                    <div className="md:w-[74px] w-[62px] md:h-[74px] h-[62px] bg-[#00249C] rounded-[10px] flex justify-center items-center xl:mt-[30px] mt-[20px]">
                        <img
                            src="/securityWhite.png"
                            alt="security"
                            className="md:w-[33.79px] md:h-[38.15px]"
                        />
                    </div>
                    <h4 className="xl:text-[28px] sm:text-[23.78px] font-[500] text-[#00249C] text-base/[35px]">
                        Защитное покрытие и финишная обработка
                    </h4>
                </div>
            </div>
        </div>
    )
}