'use client';

import Link from 'next/link';
import type { SearchResult } from '@/shared/api/fetchSearch';

type SearchResultCardProps = { result: SearchResult };

export function SearchResultCard({ result }: SearchResultCardProps) {

  return (
    <Link
      href={result.url}
      className="flex min-h-[104px] w-full gap-[12px] rounded-[12px] border border-[#00249c] bg-white p-[10px] transition-colors hover:bg-[#f5f7ff] focus-visible:outline-2 focus-visible:outline-[#00249c] max-[600px]:min-h-[114px] max-[600px]:gap-[8px] max-[600px]:p-[7px]"
    >
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <p className="line-clamp-3 text-[14px] leading-[1.2] font-semibold text-[#00249c] max-[600px]:text-[12px]">
          {result.title}
        </p>
        <p className="mt-2 line-clamp-2 text-[12px] leading-[1.3] text-[#4b5563] max-[600px]:text-[11px]">{result.description}</p>
        <span className="mt-2 self-end text-[11px] text-[#747474]">{result.section}</span>
      </div>
    </Link>
  );
}
