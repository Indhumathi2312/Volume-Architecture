import Image from "next/image";
import { siteData } from "@/data/site";
import { ArrowRightIcon } from "./Icons";

export function CtaSection() {
  return (
    <section id="cta" className="relative w-full bg-[#DBF264] text-[#1A1D0C]">
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-[rgba(26,29,12,0.1)] px-4 py-24 sm:px-5 lg:h-[652px] lg:px-[20px] lg:py-0">
          {/* Decorative Left & Right Blueprint Wireframes */}
          <Image
            src="/svg/wireframe-cta.svg"
            alt=""
            width={550}
            height={571}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 hidden -scale-x-100 select-none opacity-35 lg:block"
          />
          <Image
            src="/svg/wireframe-cta.svg"
            alt=""
            width={550}
            height={571}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 hidden select-none opacity-35 lg:block"
          />

          {/* Centered CTA Content */}
          <div className="relative z-10 mx-auto flex max-w-[1140px] flex-col items-center text-center lg:pt-[140px]">
            <h2 className="text-[40px] font-light leading-[1.0] tracking-[-0.03em] text-[#1A1D0C] sm:text-[72px] lg:text-[107px]">
              {siteData.cta.headline}
            </h2>

            <div className="mt-12 flex flex-col items-center gap-[12px] lg:mt-[64px]">
              <a
                href={siteData.cta.primaryHref}
                className="inline-flex h-[54px] min-w-[245px] items-center justify-center gap-[10px] whitespace-nowrap bg-black px-[20px] py-[16px] text-[16px] font-normal leading-[1.4] text-[#DBF264] transition-opacity hover:opacity-90"
              >
                <span>{siteData.cta.primaryLabel}</span>
                <ArrowRightIcon className="h-[14px] w-[16px]" />
              </a>

              <a
                href={siteData.cta.secondaryHref}
                className="inline-flex h-[54px] items-center justify-center whitespace-nowrap px-[20px] py-[16px] text-[16px] font-normal leading-[1.4] text-black/60 transition-colors hover:text-black"
              >
                {siteData.cta.secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
