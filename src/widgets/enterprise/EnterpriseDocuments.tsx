import Image from "next/image";
import { DocumentBookmarkIcon } from "./DocumentBookmarkIcon";
import { DownloadIcon } from "./DownloadIcon";

export function EnterpriseDocuments() {
  return (
    <section className="grid gap-10 lg:grid-cols-[620px_minmax(0,1fr)] lg:items-start lg:gap-12" aria-labelledby="enterprise-documents-title">
      <div>
        <h2 id="enterprise-documents-title" className="text-[20px] font-semibold leading-[1.1] text-[#002aa5] after:mt-3 after:block after:h-[1px] after:w-[36px] after:bg-[#d39e3d] after:content-[''] min-[640px]:text-[22px] min-[640px]:after:w-[48px] min-[1024px]:text-[48px] min-[1024px]:after:mt-[23px] min-[1024px]:after:h-[2px] min-[1024px]:after:w-[71px]">Документы предприятия</h2>
        <p className="mt-4 max-w-[560px] text-[12px] leading-[1.18] text-[#252525] min-[640px]:mt-5 min-[640px]:text-[16px] min-[1024px]:mt-7 min-[1024px]:text-[28px]">Основные документы, регулирующие деятельность предприятия</p>
        <div className="mt-7 grid grid-cols-2 gap-[10px] min-[640px]:mt-[54px] min-[640px]:gap-6">
          <a className="inline-flex min-h-[34px] w-full items-center justify-center gap-1 rounded-[5px] bg-[#002aa5] px-1 py-1 text-[8px] leading-[1.1] text-white min-[640px]:min-h-[48px] min-[640px]:gap-2 min-[640px]:rounded-[8px] min-[640px]:px-3 min-[640px]:py-2 min-[640px]:text-[13px] min-[1024px]:h-[92px] min-[1024px]:gap-3 min-[1024px]:rounded-[14px] min-[1024px]:px-4 min-[1024px]:py-[18px] min-[1024px]:text-[24px]" href="#enterprise-documents-files">
            <DocumentBookmarkIcon />
            <span className="whitespace-nowrap">Открыть устав</span><DownloadIcon />
          </a>
          <a className="inline-flex min-h-[34px] w-full items-center justify-center gap-1 rounded-[5px] border border-[#002aa5] px-1 py-1 text-[8px] leading-[1.1] text-[#002aa5] min-[640px]:min-h-[48px] min-[640px]:gap-2 min-[640px]:rounded-[8px] min-[640px]:px-3 min-[640px]:py-2 min-[640px]:text-[13px] min-[1024px]:h-[92px] min-[1024px]:gap-3 min-[1024px]:rounded-[14px] min-[1024px]:px-4 min-[1024px]:py-[18px] min-[1024px]:text-[24px]" href="#enterprise-documents-files">
            <DocumentBookmarkIcon />
            <span>Открыть свидетельство</span><DownloadIcon />
          </a>
        </div>
      </div>
      <figure id="enterprise-documents-files" className="relative mt-6 aspect-[340/328] overflow-hidden rounded-[20px] min-[640px]:mt-0 min-[640px]:aspect-[644/332] min-[640px]:rounded-[12px]">
        <Image src="/figma/f4f74.png" alt="Документы предприятия" fill sizes="(min-width: 1100px) 644px, 100vw" className="object-cover" />
      </figure>
    </section>
  );
}
