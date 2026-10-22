import React from 'react'

export const VacanciesCard = () => {
        const vac = [
        {
            id: 1,
            direction: "Сварщик",
            skills: {
                education: "Профильное образование.",
                experience: "Опыт от 1 года.",
                parameters: {
                    skillOne: "Знание методов сварки.",
                    skillTwo: "Ответственность и внимательность.",
                    skillThree: "Сертификат сварщика.",
                    skillFour: "Соблюдение техники безопасности."
                }
            }
        },
        {
            id: 2,
            direction: "Уборщица",
            skills: {
                education: "Образование не обязательно.",
                experience: "Опыт уборки — преимущество.",
                parameters: {
                    skillOne: "Ответственность и аккуратность.",
                    skillTwo: "Умение работать с чистящими средствами.",
                    skillThree: "Пунктуальность.",
                }
            }
        },
        {
            id: 3,
            direction: "Сварщик",
            skills: {
                education: "Профильное образование.",
                experience: "Опыт от 1 года.",
                parameters: {
                    skillOne: "Знание методов сварки.",
                    skillTwo: "Ответственность и внимательность.",
                    skillThree: "Сертификат сварщика.",
                    skillFour: "Соблюдение техники безопасности."
                }
            }
        },
        {
            id: 4,
            direction: "Уборщица",
            skills: {
                education: "Образование не обязательно.",
                experience: "Опыт уборки — преимущество.",
                parameters: {
                    skillOne: "Ответственность и аккуратность.",
                    skillTwo: "Умение работать с чистящими средствами.",
                    skillThree: "Пунктуальность.",
                }
            }
        },
        {
            id: 5,
            direction: "Сварщик",
            skills: {
                education: "Профильное образование.",
                experience: "Опыт от 1 года.",
                parameters: {
                    skillOne: "Знание методов сварки.",
                    skillTwo: "Ответственность и внимательность.",
                    skillThree: "Сертификат сварщика.",
                    skillFour: "Соблюдение техники безопасности."
                }
            }
        },
        {
            id: 6,
            direction: "Уборщица",
            skills: {
                education: "Образование не обязательно.",
                experience: "Опыт уборки — преимущество.",
                parameters: {
                    skillOne: "Ответственность и аккуратность.",
                    skillTwo: "Умение работать с чистящими средствами.",
                    skillThree: "Пунктуальность.",
                }
            }
        }
    ]
  return (
            <div className="container">
            <div className="w-auto h-auto mb-[100px]">
                <div className="lg:w-[262px] w-[229px] flex flex-col lg:gap-[10px] gap-[12px] md:m-[40px_auto] sm:mt-[40px] sm:mb-[45px] sm:m-auto m-[45px_auto] text-[#3C50A6]">
                    <ul className="text-center list-disc pl-5">
                        <li className="md:text-[16px] text-[14px]">
                            Отправьте резюме по адресу:
                        </li>
                    </ul>
                    <h4 className="text-center md:text-[20px] sm:text-[18px] text-[16px] font-[600]">
                        E-mail: hr@uchkun.kg
                    </h4>
                </div>
                <div
                    className="max-w-[1280px] flex column flex-wrap justify-center lg:gap-[52px] gap-[20px] m-auto"
                >
                    {vac.map((item, index) => (
                        <div
                            key={item.id}
                            className={`
                                lg:w-[392px] 
                                md:w-[329px] 
                                w-[320px] 
                                lg:min-h-[359px] 
                                md:min-h-[301px] 
                                min-h-[293px] 
                                lg:p-[30px]
                                md:p-[25px]
                                p-[24px_20px] 
                                rounded-[10px] 
                                relative
                                ${index % 2 !== 0 ? 
                                    "bg-[#00249C] text-[#fff]" : 
                                    "bg-[#fff] text-[#00249C]"
                                }`}
                        >
                            <h4
                                className="text-[14px] font-[300] md:pb-[10px] pb-[7px]"
                            >
                                ВАКАНСИЯ
                            </h4>
                            <h3
                                className="xl:text-[24px] ld:text-[20px] text-[18px] font-[400] md:pb-[27px] pb-[22px]"
                            >
                                {item.direction}
                            </h3>
                            <div className="lg:mb-[69px] md:mb-[55px] mb-[54px]">
                                <ul className="text-base/5 list-disc pl-5 items-start">
                                    <li
                                        className="lg:text-[16px] text-[14px] font-[400]"
                                    >
                                        {item.skills.education}
                                    </li>
                                    <li
                                        className="lg:text-[16px] text-[14px] font-[400]"
                                    >
                                        {item.skills.experience}
                                    </li>
                                    {Object.values(item.skills.parameters).map((skill, index) => (
                                        <li
                                            key={index}
                                            className="lg:text-[16px] text-[14px] font-[400]"
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="absolute bottom-[8.5%]">
                                <button
                                    className={`
                                    lg:w-[209px]
                                    md:w-[175px]
                                    w-[170px]
                                    lg:max-h-[44px]
                                    md:-max-h-[36.8px]
                                    max-h-[35px]
                                    ld:p-[10px]
                                    md:p-[8.95px] 
                                    p-[8.46px]
                                    rounded-[10px] 
                                    lg:text-[20px] 
                                    text-[16px]
                                    font-[400] 
                                    flex
                                    items-center
                                    ${index % 2 === 0 ?
                                            "bg-[#00249C] text-[#fff]" :
                                            "bg-[#fff] text-[#00249C]"
                                        }
                                `}
                                >
                                    +996 (706) 746 747
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
  )
}
