"use client"

import { useMarking } from '@/app/(pages)/marking/model/useMarking';
import { useTranslations } from 'next-intl';

export const LabelingCenter = () => {
    const t = useTranslations("Marking");

    const { data } = useMarking();

    return (
        <section className="container mx-auto px-4 my-[60px] xl:my-[80px]">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.6fr_1fr] gap-[30px] items-start">
                <div className="md:col-start-1 md:row-start-1">
                    <h2 className="text-[32px] sm:text-[36px] xl:text-[48px] text-[#00249C] font-semibold pb-4 leading-[1.2]">
                        {data?.center.title}
                    </h2>
                    <p className="max-w-[580px] text-[18px] sm:text-[20px] font-normal text-[#333] leading-[1.5]">
                        {data?.center.description}
                    </p>
                </div>

                <div className="w-full h-full overflow-hidden rounded-[20px] md:col-start-2 md:row-start-1 xl:row-span-2 shadow-sm">
                    {data?.center.image ? (
                        <img
                            src={data.center.image}
                            alt={data.center.title ?? ""}
                            className="w-full h-full min-h-[313px] xl:h-full object-cover rounded-[20px]"
                        />
                    ) : (
                        <div
                            aria-hidden="true"
                            className="min-h-[313px] h-full w-full rounded-[20px] bg-gradient-to-br from-[#dce5ff] via-[#9cafe6] to-[#00249c] xl:h-full"
                        />
                    )}
                </div>

                <div className="md:col-span-2 xl:col-span-1 xl:col-start-1 xl:row-start-2 flex flex-col md:flex-row xl:flex-row gap-[30px] justify-between items-stretch">

                    <div className="flex flex-col gap-6 justify-center text-[#00249C] py-2 flex-1">
                        <div className="flex items-center gap-5">
                            <div className="w-[60px] h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center shrink-0 shadow-sm">
                                <img src="/email.png" alt="email" className="w-[30px] h-[30px] object-contain" />
                            </div>
                            <span className="text-[16px] sm:text-[18px] font-medium break-all">{data?.center.contacts.email}</span>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="w-[60px] h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center shrink-0 shadow-sm">
                                <img src="/phone.png" alt="phone" className="w-[30px] h-[30px] object-contain" />
                            </div>
                            <span className="text-[16px] sm:text-[18px] font-medium">{data?.center.contacts.phone}</span>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="w-[60px] h-[60px] bg-[#00249C] rounded-[10px] flex justify-center items-center shrink-0 shadow-sm">
                                <img src="/international.png" alt="international" className="w-[30px] h-[30px] object-contain" />
                            </div>
                            <span className="text-[16px] sm:text-[18px] font-medium">{data?.center.contacts.website}</span>
                        </div>
                    </div>

                    <div className="w-full md:w-[354px] xl:w-[364px] border border-[#00249C] rounded-[10px] p-[30px] text-[#00249C] flex flex-col justify-between bg-white shadow-sm shrink-0">
                        <div>
                            <h3 className="text-[24px] sm:text-[28px] font-semibold pb-3">
                                {data?.center.contact_us.title}
                            </h3>
                            <p className="text-[16px] sm:text-[18px] font-normal pb-6 leading-[1.4] text-[#444]">
                                {data?.center.contact_us.description}
                            </p>
                        </div>
                        <div>
                            <button 
                                className="w-full sm:w-[174px] h-[40px] flex justify-center items-center text-[16px] text-white font-medium bg-[#00249C] rounded-[10px] hover:bg-[#001d80] transition-all shadow-sm"
                                onClick={() => window.open(data?.center.contact_us.button_url || "#", "_blank")}    
                            >
                                {data?.center.contact_us.button_text || t("button")}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
