'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/shared/i18n/language';

const languages = [
  { code: 'ru', label: 'Ru', name: 'Русский' },
  { code: 'ky', label: 'Kg', name: 'Кыргызча' },
  { code: 'en', label: 'Eng', name: 'English' },
] as const;

const items = [
  { label: 'О нас', href: '/about', dropdown: true },
  { label: 'Деятельность', href: '/#directions', dropdown: true },
  { label: 'Новости', href: '/news', dropdown: false },
  { label: 'Контакты', href: '/#contacts', dropdown: false },
  { label: 'Вакансии', href: '/#vacancies', dropdown: false },
] as const;

export const Header = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setLanguageOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setLanguageOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setLanguageOpen(false);
            setExpanded(null);
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      htmlOverflow: html.style.overflow,
    };

    // Fixed body prevents background scrolling on iOS Safari as well.
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';

    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      html.style.overflow = previous.htmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)');
    const closeOnDesktop = () => {
      if (desktop.matches) {
        setMenuOpen(false);
        setExpanded(null);
      }
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const CloseIcon = () => <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
  const arrow = isHome ? '64dec.svg' : 'fc7b8.svg';

  const renderResponsiveItems = (variant: "tablet" | "mobile") => (
          <div className={variant === "tablet" ? "ml-[103px] flex w-[177px] shrink-0 flex-col items-start gap-[23px]" : "ml-[calc(50%-50px)] flex w-[190px] max-w-[calc(100%-20px)] shrink-0 flex-col items-start gap-[8px] self-start"}>
            {items.map(item => (
              <div key={item.label} className="w-full min-w-0 shrink-0 text-left">
                {item.dropdown ? (
                  <>
                    <button type="button" aria-expanded={expanded === item.label} onClick={() => setExpanded(current => current === item.label ? null : item.label)} className="flex h-[32px] min-h-[32px] w-full touch-manipulation items-center justify-start gap-[5px] whitespace-nowrap rounded-md bg-transparent px-[10px] text-[16px] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white min-[601px]:text-[20px]">
                      {t(item.label)} {expanded === item.label ? <CloseIcon /> : <img src="/figma/64dec.svg" width={12} height={8} alt="" />}
                    </button>
                    {expanded === item.label && (
                      <div
                        role="group"
                        aria-label={`Подразделы: ${t(item.label)}`}
                        className="relative z-10 w-[220px] max-w-[calc(100vw-32px)] shrink-0 overflow-visible py-[8px] pl-[10px] text-left text-[14px] leading-[1.45] text-white animate-[submenu-in_220ms_ease-out] min-[601px]:w-[240px]"
                      >
                        {(item.label === 'Деятельность'
                          ? ['Документы и идентификация', 'Защищённая полиграфия', 'Маркировка', 'Печать книги']
                          : ['Управление и история', 'О предприятии']
                        ).map(subitem => (
                          <Link
                            key={subitem}
                            href={item.href}
                            onClick={() => { setMenuOpen(false); setExpanded(null); }}
                            className="block w-full whitespace-normal break-normal py-[5px] text-left text-[14px] hover:underline focus-visible:outline-2 focus-visible:outline-white"
                          >
                            {t(subitem)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : <Link href={item.href} onClick={() => setMenuOpen(false)} className="flex h-[32px] min-h-[32px] w-full items-center justify-start whitespace-nowrap px-[10px] focus:outline-none focus-visible:underline min-[601px]:text-[20px]">{t(item.label)}</Link>}
              </div>
            ))}
          </div>
  );

  return (
    <header className={`absolute inset-x-0 top-0 z-[100] isolate w-full overflow-visible font-sans ${isHome ? 'text-[#f6f6f6]' : 'rounded-b-[10px] bg-[#fffffe] text-[#010016]'}`}>
      <div className="mx-auto flex h-[64px] w-full max-w-[1440px] items-center justify-between px-[16px] min-[601px]:h-[84px] min-[601px]:px-[24px] min-[1100px]:relative min-[1100px]:px-[80px]">
        <Link href="/" aria-label="Учкун — главная" className="shrink-0">
          <img src="/figma/4f8d6.svg" alt="Учкун" width={136} height={32} className="h-[32px] w-[136px]" />
        </Link>

        <nav aria-label="Основная навигация" className="relative z-[110] hidden min-w-0 shrink-0 items-center gap-[20px] overflow-visible whitespace-nowrap text-[16px] font-semibold leading-[1.4] min-[1100px]:absolute min-[1100px]:left-1/2 min-[1100px]:flex min-[1100px]:-translate-x-1/2">
          {items.map(item => (
            <div key={item.label} className="relative shrink-0">
              {item.dropdown ? (
                <>
                  <button type="button" aria-expanded={expanded === item.label} onClick={() => setExpanded(current => current === item.label ? null : item.label)} className="flex h-[46px] items-center gap-[4px] whitespace-nowrap bg-transparent p-0 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#cb9a42]">
                    {t(item.label)} {expanded === item.label ? <CloseIcon /> : <img src={`/figma/${arrow}`} width={14} height={8} alt="" />}
                  </button>
                  {expanded === item.label && (
                    <div className={`absolute left-0 top-[43px] z-[120] flex min-w-[230px] flex-col gap-[8px] whitespace-normal bg-transparent pt-[3px] text-[14px] font-medium leading-[1.25] drop-shadow-[0_1px_2px_rgba(0,0,0,.35)] ${isHome ? 'text-white' : 'text-[#010016]'}`}>
                      {item.label === 'Деятельность' ? (
                        <>
                          <Link href="/#directions" onClick={() => setExpanded(null)} className="hover:underline">Документы<br />и идентификация</Link>
                          <Link href="/#directions" onClick={() => setExpanded(null)} className="whitespace-nowrap hover:underline">Защищенная полиграфия</Link>
                          <Link href="/#directions" onClick={() => setExpanded(null)} className="hover:underline">Маркировка</Link>
                          <Link href="/#directions" onClick={() => setExpanded(null)} className="hover:underline">Печать книги</Link>
                        </>
                      ) : (
                        <>
                          <Link href="/about" onClick={() => setExpanded(null)} className="whitespace-nowrap hover:underline">Управление и история</Link>
                          <Link href="/about" onClick={() => setExpanded(null)} className="hover:underline">О предприятии</Link>
                        </>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.href} className="flex h-[46px] items-center whitespace-nowrap bg-transparent p-0 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#cb9a42]">{t(item.label)}</Link>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto hidden h-[46px] shrink-0 items-center gap-[20px] min-[601px]:flex">
          <Link href="/search" aria-label="Перейти на страницу поиска" onClick={() => setLanguageOpen(false)} className="flex h-[46px] w-[24px] items-center justify-center focus-visible:outline-2 focus-visible:outline-[#cb9a42]">
            <img src={`/figma/${isHome ? '3f532.svg' : 'a115d.svg'}`} width={24} height={24} alt="" />
          </Link>
          <div className="relative" ref={languageRef}>
            <button type="button" aria-label="Выбрать язык" aria-expanded={languageOpen} onClick={() => setLanguageOpen(value => !value)} className="flex h-[46px] items-center gap-[4px] text-[18px] font-semibold focus-visible:outline-2 focus-visible:outline-[#cb9a42]">
              {languages.find(item => item.code === language)?.label}
              <img src={`/figma/${arrow}`} width={14} height={8} alt="" />
            </button>
            {languageOpen && (
              <div className="absolute right-0 top-[48px] z-[80] w-[155px] rounded-[10px] bg-[#111827] p-[8px] text-white shadow-lg">
                {languages.map(item => (
                  <button key={item.code} type="button" aria-pressed={language === item.code} onClick={() => { setLanguage(item.code); setLanguageOpen(false); }} className="block w-full rounded px-3 py-2 text-left text-[14px] hover:bg-white/10">
                    {item.label} · {item.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-label="Открыть мобильное меню"
          aria-expanded={menuOpen}
          aria-controls="uchkun-mobile-menu"
          tabIndex={menuOpen ? -1 : 0}
          onClick={() => { setMenuOpen(true); setExpanded(null); setLanguageOpen(false); }}
          className={`relative z-[80] ml-[20px] flex h-[30px] w-[30px] shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-[#cb9a42] min-[601px]:hidden ${menuOpen ? "invisible pointer-events-none" : ""}`}
        >
          <span aria-hidden="true" className={`flex h-[24px] w-[26px] flex-col justify-between py-[4px] ${isHome ? 'text-white' : 'text-[#111827]'}`}>
            <span className="block h-[2px] w-full rounded-full bg-current" />
            <span className="block h-[2px] w-full rounded-full bg-current" />
            <span className="block h-[2px] w-full rounded-full bg-current" />
          </span>
        </button>
        <button
          type="button"
          aria-label="Открыть планшетное меню"
          aria-expanded={menuOpen}
          aria-controls="uchkun-tablet-menu"
          tabIndex={menuOpen ? -1 : 0}
          onClick={() => { setMenuOpen(true); setExpanded(null); setLanguageOpen(false); }}
          className={`relative z-[80] ml-[20px] hidden h-[46px] w-[46px] shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-[#cb9a42] min-[601px]:flex min-[1100px]:hidden ${menuOpen ? "invisible pointer-events-none" : ""}`}
        >
          <span aria-hidden="true" className={`flex h-[30px] w-[36px] flex-col justify-between py-[4px] ${isHome ? 'text-white' : 'text-[#111827]'}`}>
            <span className="block h-[3px] w-full rounded-full bg-current" />
            <span className="block h-[3px] w-full rounded-full bg-current" />
            <span className="block h-[3px] w-full rounded-full bg-current" />
          </span>
        </button>
      </div>


      {menuOpen && (
        <button
          type="button"
          aria-label="Закрыть меню при нажатии вне панели"
          onClick={() => { setMenuOpen(false); setExpanded(null); }}
          className="fixed inset-0 z-[60] cursor-default bg-transparent min-[1100px]:hidden"
        />
      )}

      <nav
        id="uchkun-mobile-menu"
        aria-label="Мобильная навигация"
        aria-hidden={!menuOpen}
        className={`absolute inset-x-0 top-0 z-[70] flex w-full min-h-[310px] max-h-[100dvh] flex-col items-center overflow-x-hidden overflow-y-auto overscroll-contain bg-[#111827] pb-[23px] pt-[39px] text-[16px] font-normal leading-[1.4] text-white shadow-lg transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none min-[601px]:hidden ${menuOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <button
          type="button"
          aria-label="Закрыть мобильное меню"
          onClick={() => { setMenuOpen(false); setExpanded(null); }}
          className="absolute right-[10px] top-[21px] flex h-[35px] w-[35px] items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
        >
          <span aria-hidden="true" className="relative block h-[35px] w-[35px]">
            <span className="absolute left-[5px] top-[17px] block h-[2px] w-[25px] rotate-45 rounded-full bg-white" />
            <span className="absolute left-[5px] top-[17px] block h-[2px] w-[25px] -rotate-45 rounded-full bg-white" />
          </span>
        </button>
        <div className="mb-[16px] flex h-[40px] items-center justify-center gap-[16px]">
          {languages.map(item => (
            <button
              key={item.code}
              type="button"
              aria-pressed={language === item.code}
              onClick={() => setLanguage(item.code)}
              className={`flex h-[40px] min-w-[40px] items-center justify-center rounded-[10px] px-[8px] text-white ${language === item.code ? "border border-white text-[20px]" : "text-[24px]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {renderResponsiveItems("mobile")}
      </nav>
      <nav
        id="uchkun-tablet-menu"
        aria-label="Планшетная навигация"
        aria-hidden={!menuOpen}
        className={`absolute right-[24px] top-[84px] z-[70] hidden w-[360px] min-h-[310px] max-h-[calc(100dvh-84px)] flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-[#111827] pb-[29px] pt-[29px] text-[20px] font-normal leading-[1.4] text-white shadow-lg transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none min-[601px]:flex min-[1100px]:hidden ${menuOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <button
          type="button"
          aria-label="Закрыть планшетное меню"
          onClick={() => { setMenuOpen(false); setExpanded(null); }}
          className="absolute right-[10px] top-[21px] flex h-[35px] w-[35px] items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
        >
          <span aria-hidden="true" className="relative block h-[35px] w-[35px]">
            <span className="absolute left-[5px] top-[17px] block h-[2px] w-[25px] rotate-45 rounded-full bg-white" />
            <span className="absolute left-[5px] top-[17px] block h-[2px] w-[25px] -rotate-45 rounded-full bg-white" />
          </span>
        </button>
        {renderResponsiveItems("tablet")}
      </nav>
    </header>
  );
};
