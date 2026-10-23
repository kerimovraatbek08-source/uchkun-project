

export const LabelingCenter = () => {

    return (
        <div className="container flex flex-col xl:my-[80px] my-[60px]">
            <div className="grid xl:grid-cols-[1.6fr_1fr] md:grid-cols-[1fr_1fr] xl:gap-[30px] md:gap-[10px] gap-[30px]">
                <div className="col-start-1 row-start-1">
                    <h2
                        className="xl:text-[48px] sm:text-[36px] text-[32px] text-[#00249C] font-[600] pb-[20px]"
                    >
                        Центр маркировки товаров
                    </h2>
                    <p
                        className="max-w-[580px] text-[20px] font-[400] text-base/[25px]"
                    >
                        ОАО «Учкун» обеспечивает развитие и сопровождение информационной инфраструктуры системы маркировки, а также взаимодействие с государственными органами и участниками товарооборота.
                    </p>
                </div>
                <div
                    className="
                            xl:w-[534px] 
                            md:w-[354px]
                            xl:h-[100%] 
                            md:h-[313px]
                            xl:col-start-2 
                            md:col-start-2
                            xl:row-start-1
                            md:row-start-1 
                            xl:row-span-2 
                            md:row-span-1
                            m-auto
                        "
                >
                    <img
                        src="/workers.jpg"
                        alt="workers"
                        className="w-[100%] md:h-[100%] min-h-[313px] rounded-[20px]"
                    />
                </div>
                <div
                    className="
                            flex 
                            gap-[5%] 
                            md:flex-row
                            flex-col
                            xl:justify-normal
                            md:justify-around
                            xl:col-start-1 
                            xl:row-start-2 
                            md:col-span-2 
                            xl:m-0
                            md:mt-[35px]
                        "
                >
                    <div className="xl:min-w-[20%] min-w-[25%] flex flex-col gap-[30px] justify-center text-[#00249C]">
                        <div className="flex gap-[20px] xl:w-auto sm:w-[325px]">
                            <div className="w-[60px] h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center">
                                <img
                                    src="/email.png"
                                    alt="email"
                                    className="min-w-[30px] min-h-[30px]"
                                />
                            </div>
                            <div className="flex items-center">
                                <h4>info@teksher.kg</h4>
                            </div>
                        </div>
                        <div className="flex gap-[20px]">
                            <div className="min-w-[60px] min-h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center">
                                <img
                                    src="/phone.png"
                                    alt="phone"
                                    className="min-w-[30px] min-h-[30px]"
                                />
                            </div>
                            <div className="flex items-center">
                                <h4>+996 999 333 999</h4>
                            </div>
                        </div>
                        <div className="flex gap-[20px]">
                            <div className="w-[60px] h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center">
                                <img
                                    src="/international.png"
                                    alt="international"
                                    className="min-w-[30px] min-h-[30px]"
                                />
                            </div>
                            <div className="flex items-center">
                                <h4>main.teksher.kg</h4>
                            </div>
                        </div>
                    </div>
                    <div className="xl:w-[364px] md:w-[354px] w-[100%] xl:h-[320px] md:h-[324px] h-auto border-1 border-[#00249C] rounded-[10px] p-[30px] text-[#00249C] relative">
                        <h3 className="text-[28px] font-[600] pb-[30px]">
                            Свяжитесь с нами
                        </h3>
                        <p className="text-[20px] font-[400] pb-[64px] text-base/[21.5px]">
                            Оставьте заявку — наши специалисты ответят на все вопросы и помогут с выбором решения.
                        </p>
                        <div className="absolute bottom-[30px]">
                            <button className="w-[174px] h-[40px] flex justify-center items-center text-[16px] text-[#fff] font-[400] bg-[#00249C] rounded-[10px]">
                                Написать нам
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}