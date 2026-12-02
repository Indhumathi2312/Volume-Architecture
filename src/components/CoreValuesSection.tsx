import Image from "next/image";
import { coreValuesData } from "@/data/coreValues";
import { ArrowDownLeftThinIcon, CoreValueIcon } from "./Icons";

export function CoreValuesSection() {
  const row1Items = coreValuesData.items.filter((item) => item.row === 1);
  const row2Items = coreValuesData.items.filter((item) => item.row === 2);

  return (
    <section
      id="core-values"
      className="relative w-full bg-[#1A1D0C] text-white"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-white/10 px-4 py-16 sm:px-5 lg:h-[1315px] lg:px-[20px] lg:py-[100px]">
          {/* Decorative Architectural Blueprint Wireframe */}
          <Image
            src="/svg/wireframe-core-value.svg"
            alt=""
            width={550}
            height={865}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden select-none opacity-[0.18] lg:block"
          />

          {/* Top Header Area */}
          <div className="relative z-10 flex flex-col gap-10 lg:block lg:h-[439px]">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[254px]">
              <p className="shrink-0 text-[16px] font-normal leading-[1.4] text-white">
                {coreValuesData.eyebrowLead}
                <em className="italic">{coreValuesData.eyebrowItalic}</em>
              </p>

              <h2 className="max-w-[554px] text-[36px] font-light leading-[1.0] tracking-[-0.025em] text-white sm:text-[48px] lg:text-[64px]">
                {coreValuesData.headline}
              </h2>
            </div>

            <p className="max-w-[391px] text-[16px] font-normal leading-[1.4] text-white/70 lg:absolute lg:left-[623px] lg:top-[273px] lg:text-right">
              {coreValuesData.description}
            </p>
          </div>

          {/* 4x2 Value Bento Grid */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
            {/* Row 1: 3 Cards + 1 Empty Spacer */}
            {row1Items.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[280px] flex-col justify-between bg-[#1F2211] p-[20px] lg:h-[328px]"
              >
                <div className="flex h-[42px] w-[42px] items-center justify-center bg-[#DBF264] text-[#1A1D0C]">
                  <CoreValueIcon name={item.icon} className="h-[18px] w-[18px]" />
                </div>

                <div className="flex flex-col gap-[16px]">
                  <h3 className="text-[24px] font-normal leading-[1.4] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[1.4] text-white/70">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}

            <div aria-hidden="true" className="hidden lg:block" />

            {/* Row 2: Decorative Lime Diagonal Arrow + 3 Cards */}
            <div
              aria-hidden="true"
              className="hidden h-[328px] items-center justify-center text-[#DBF264] lg:flex"
            >
              <ArrowDownLeftThinIcon className="h-[132px] w-[132px]" />
            </div>

            {row2Items.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[280px] flex-col justify-between bg-[#1F2211] p-[20px] lg:h-[328px]"
              >
                <div className="flex h-[42px] w-[42px] items-center justify-center bg-[#DBF264] text-[#1A1D0C]">
                  <CoreValueIcon name={item.icon} className="h-[18px] w-[18px]" />
                </div>

                <div className="flex flex-col gap-[16px]">
                  <h3 className="text-[24px] font-normal leading-[1.4] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[1.4] text-white/70">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
