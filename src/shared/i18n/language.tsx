'use client';
import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

type Language = 'ru' | 'ky' | 'en';
const eventName = 'uchkun-language-change';
const translations: Record<'ky' | 'en', Record<string, string>> = {
  ky: {
    '1926 год':'1926-жыл','О нас':'Биз жөнүндө','Деятельность':'Ишмердүүлүк','Новости':'Жаңылыктар','Контакты':'Байланыш','Вакансии':'Бош орундар',
    'Государственный траст основан на качественной печати.':'Мамлекеттик ишеним сапаттуу басмага негизделет.',
    'Надежное производство во благо Кыргызстана':'Кыргызстандын жыргалчылыгы үчүн ишенимдүү өндүрүш',
    'Защищённые документы, современная полиграфия и решения, которым доверяет государство.':'Корголгон документтер, заманбап полиграфия жана мамлекет ишеним арткан чечимдер.',
    'Подробнее':'Кененирээк','Надежность':'Ишенимдүүлүк','Стандарты качества и безопасности':'Сапат жана коопсуздук стандарттары','Опыт':'Тажрыйба','Более 100 лет успешной работы':'100 жылдан ашык ийгиликтүү иш','Ответственность':'Жоопкерчилик','Вклад в развитие регионов и общества':'Аймактардын жана коомдун өнүгүшүнө салым',
    'Мы создаём ценность для будущих поколений':'Келечек муундар үчүн баалуулуктарды жаратабыз',
    'ГП «Учкун» — современное предприятие, объединяющее многолетний опыт, современные технологии и профессиональную команду. Мы производим качественную продукцию, развиваем производственные мощности и вносим вклад в экономическое развитие Кыргызстана.':'«Учкун» мамлекеттик ишканасы — көп жылдык тажрыйбаны, заманбап технологияларды жана кесипкөй жамаатты бириктирген ишкана. Биз сапаттуу продукция өндүрүп, өндүрүштүк кубаттуулукту өнүктүрүп, Кыргызстандын экономикалык өсүшүнө салым кошобуз.',
    'Надёжность и опыт на службе государства':'Ишенимдүүлүк жана тажрыйба мамлекеттин кызматында',
    'АО «Учкун» — ведущий производитель защищенной полиграфической продукции и государственных документов в Кыргызской Республике с 1926 года.':'«Учкун» ААК 1926-жылдан бери Кыргыз Республикасында корголгон полиграфиялык продукцияны жана мамлекеттик документтерди өндүргөн алдыңкы ишкана болуп саналат.',
    'Мы сочетаем многолетний опыт и современные технологии, чтобы обеспечивать высокое качество, безопасность и доверие миллионов граждан.':'Жогорку сапатты, коопсуздукту жана миллиондогон жарандардын ишенимин камсыз кылуу үчүн көп жылдык тажрыйба менен заманбап технологияларды айкалыштырабыз.',
    'Подробнее о предприятии':'Ишкана жөнүндө кененирээк','Сотрудников':'Кызматкер','Сомов дохода в 2025 году':'2025-жылдагы киреше, сом','Биометрических паспортов':'Биометрикалык паспорт','Начало истории':'Тарыхтын башталышы','Наши направления':'Биздин багыттар','Документы':'Документтер','Защищенная полиграфия':'Корголгон полиграфия','Маркировка':'Маркировкалоо','Печать книг':'Китеп басып чыгаруу',
    'ОАО «Учкун» подготовило на 10 тысяч больше государственных документов выпускников, чем в прошлом году':'«Учкун» ААК бүтүрүүчүлөр үчүн былтыркыга караганда 10 миңге көп мамлекеттик документ даярдады',
    'В 2026 году ОАО «Учкун» по договору с Министерством образования обеспечило выпускников государственными документами.':'2026-жылы «Учкун» ААК Билим берүү министрлиги менен түзүлгөн келишимге ылайык бүтүрүүчүлөрдү мамлекеттик документтер менен камсыз кылды.',
    '© 2011-2026 ОАО «Учкун» — полиграфическое предприятие государственного значения.':'© 2011–2026 «Учкун» ААК — мамлекеттик маанидеги полиграфиялык ишкана.',
    'Копирование материалов возможно только с письменного разрешения администрации.':'Материалдарды администрациянын жазуу жүзүндөгү уруксаты менен гана көчүрүүгө болот.',
  },
  en: {
    '1926 год':'1926','2,5 млрд':'2.5 billion','О нас':'About us','Деятельность':'Our work','Новости':'News','Контакты':'Contacts','Вакансии':'Careers',
    'Государственный траст основан на качественной печати.':'Public trust is built on quality printing.',
    'Надежное производство во благо Кыргызстана':'Reliable production for the benefit of Kyrgyzstan',
    'Защищённые документы, современная полиграфия и решения, которым доверяет государство.':'Secure documents, modern printing and solutions trusted by the government.',
    'Подробнее':'Learn more','Надежность':'Reliability','Стандарты качества и безопасности':'Quality and security standards','Опыт':'Experience','Более 100 лет успешной работы':'Over 100 years of successful work','Ответственность':'Responsibility','Вклад в развитие регионов и общества':'Contributing to regional and social development',
    'Мы создаём ценность для будущих поколений':'We create value for future generations',
    'ГП «Учкун» — современное предприятие, объединяющее многолетний опыт, современные технологии и профессиональную команду. Мы производим качественную продукцию, развиваем производственные мощности и вносим вклад в экономическое развитие Кыргызстана.':'Uchkun is a modern state enterprise bringing together years of experience, modern technology and a professional team. We produce quality products, develop our production capabilities and contribute to Kyrgyzstan’s economic growth.',
    'Надёжность и опыт на службе государства':'Reliability and experience in service of the state',
    'АО «Учкун» — ведущий производитель защищенной полиграфической продукции и государственных документов в Кыргызской Республике с 1926 года.':'Since 1926, Uchkun has been a leading producer of secure printed products and official documents in the Kyrgyz Republic.',
    'Мы сочетаем многолетний опыт и современные технологии, чтобы обеспечивать высокое качество, безопасность и доверие миллионов граждан.':'We combine years of experience with modern technology to ensure high quality, security and the trust of millions of citizens.',
    'Подробнее о предприятии':'More about the company','Сотрудников':'Employees','Сомов дохода в 2025 году':'Som in revenue in 2025','Биометрических паспортов':'Biometric passports','Начало истории':'Our history began','Наши направления':'Our areas of work','Документы':'Documents','Защищенная полиграфия':'Secure printing','Маркировка':'Product marking','Печать книг':'Book printing',
    'ОАО «Учкун» подготовило на 10 тысяч больше государственных документов выпускников, чем в прошлом году':'Uchkun prepared 10,000 more official documents for graduates than last year',
    'В 2026 году ОАО «Учкун» по договору с Министерством образования обеспечило выпускников государственными документами.':'In 2026, under an agreement with the Ministry of Education, Uchkun provided graduates with official documents.',
    '© 2011-2026 ОАО «Учкун» — полиграфическое предприятие государственного значения.':'© 2011–2026 Uchkun — a printing enterprise of national importance.',
    'Копирование материалов возможно только с письменного разрешения администрации.':'Materials may only be copied with written permission from the administration.',
  },
};
function getLanguage(): Language { const value = document.cookie.match(/(?:^|;\s*)locale=([^;]+)/)?.[1]; return value === 'ky' || value === 'en' ? value : 'ru'; }
function subscribe(callback: () => void) { window.addEventListener(eventName, callback); return () => window.removeEventListener(eventName, callback); }
const Context = createContext<{language: Language; setLanguage: (value: Language) => void; t: (text: string) => string} | null>(null);
export function LanguageProvider({children}: {children: React.ReactNode}) {
  const language = useSyncExternalStore(subscribe, getLanguage, () => 'ru' as Language);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const setLanguage = (value: Language) => { document.cookie = `locale=${value}; Path=/; Max-Age=31536000; SameSite=Lax`; window.dispatchEvent(new Event(eventName)); };
  const t = (text: string) => language === 'ru' ? text : translations[language][text] ?? text;
  return <Context.Provider value={{language, setLanguage, t}}>{children}</Context.Provider>;
}
export function useLanguage() { const context = useContext(Context); if (!context) throw new Error('LanguageProvider is missing'); return context; }
