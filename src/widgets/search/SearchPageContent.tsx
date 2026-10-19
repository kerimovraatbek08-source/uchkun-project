'use client';

import { useState, type FormEvent } from 'react';
import { featuredNews } from '@/entities/news/model/data';
import { SearchResultCard } from '@/entities/news/ui/SearchResultCard';
import { useLanguage } from '@/shared/i18n/language';

export function SearchPageContent() {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(input.trim());
  };

  const hasQuery = Boolean(submitted);
  const hasNews = hasQuery && [t(featuredNews.title), t(featuredNews.description), 'Учкун']
    .some(value => value.toLocaleLowerCase().includes(submitted!.toLocaleLowerCase()));

  return (
    <main className="flex min-h-[calc(100dvh-174px)] flex-1 flex-col bg-[#f7f7f7] px-[16px] pb-[75px] pt-[145px] text-[#111827] min-[601px]:min-h-[calc(100dvh-146px)] min-[601px]:bg-white min-[601px]:px-[24px] min-[601px]:pt-[155px] min-[1100px]:min-h-[calc(100dvh-174px)] min-[1100px]:px-[80px] min-[1100px]:pt-[145px]">
      <div className="mx-auto flex w-full max-w-[700px] flex-col items-center">
        <h1 className="text-center text-[32px] leading-[1.15] font-semibold min-[601px]:text-[40px] min-[1100px]:text-[48px]">
          {t('Найдите все,')}
          <span className="block text-[#00249c]">{t('что вам нужно')}</span>
        </h1>
        <p className="mt-[12px] max-w-[445px] text-center text-[12px] leading-[1.35] text-[#111827] min-[601px]:text-[13px] min-[1100px]:text-[14px]">
          {t('Быстрый поиск по сайту - находите нужную информацию, страницы и многое другое.')}
        </p>

        <form onSubmit={search} role="search" className="mt-[26px] flex h-[56px] w-full max-w-[610px] items-center rounded-full border border-[#00249c] bg-white pl-[15px] pr-[5px] max-[600px]:mt-[24px] max-[600px]:h-[52px]">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" className="shrink-0 text-[#7a8497]">
            <circle cx="10.8" cy="10.8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder={t('Что вы ищете?')}
            aria-label={t('Поиск по сайту')}
            className="h-full min-w-0 flex-1 bg-transparent px-[12px] text-[14px] text-[#111827] outline-none placeholder:text-[#999] max-[600px]:text-[13px]"
          />
          <button
            type="submit"
            aria-label={t('Найти')}
            className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full bg-[#00249c] text-white transition-colors hover:bg-[#123fcb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00249c] max-[600px]:h-[40px] max-[600px]:w-[40px]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        {hasQuery && (
          <div className="mt-[26px] w-full max-w-[610px]" aria-live="polite">
            {hasNews ? (
              <div className="flex max-h-[380px] flex-col gap-[10px] overflow-y-auto pr-[4px] max-[600px]:max-h-[390px]">
                {Array.from({ length: 3 }, (_, index) => <SearchResultCard key={index} index={index} />)}
              </div>
            ) : (
              <p className="py-[24px] text-center text-[14px] text-[#6b7280]">{t('Ничего не найдено')}</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
