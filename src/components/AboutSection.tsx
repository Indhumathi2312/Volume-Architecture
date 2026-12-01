import Image from "next/image";
import { aboutData } from "@/data/about";

export function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white text-[#1A1D0C]">
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-[rgba(26,29,12,0.1)] px-4 py-16 sm:px-5 lg:h-[1414px] lg:px-0 lg:py-0">
          {/* Desktop exact overlapping layout */}
          <div className="flex flex-col gap-12 lg:block">
            {/* Top Row: Eyebrow + Headline */}
            <div className="flex flex-col justify-between gap-6 lg:absolute lg:left-[20px] lg:right-[20px] lg:top-[100px] lg:flex-row lg:items-start">
              <p className="text-[16px] font-normal leading-[1.4] text-[#1A1D0C]">
                {aboutData.eyebrowLead}
                <em className="italic">{aboutData.eyebrowItalic}</em>
              </p>

              <h2 className="max-w-[705px] text-[36px] font-light leading-[1.0] text-[#1A1D0C] sm:text-[48px] lg:text-right lg:text-[64px]">
                {aboutData.headline}
              </h2>
            </div>

            {/* Middle Visual Photography */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end lg:absolute lg:left-[20px] lg:top-[305px]">
              <div className="relative h-[420px] w-full overflow-hidden border border-[rgba(26,29,12,0.08)] sm:h-[696px] sm:w-[480px]">
                <Image
                  src={aboutData.primaryImage}
                  alt="VOLUME architectural studio concrete and travertine atrium"
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[190px] w-[190px] shrink-0 overflow-hidden border border-[rgba(26,29,12,0.08)]">
                <Image
                  src={aboutData.secondaryImage}
                  alt="Fluted stone and smoked oak architectural material detail"
                  fill
                  sizes="190px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Vertical VOLUME Watermark Mark */}
            <Image
              src="/svg/about-mark.svg"
              alt=""
              width={73}
              height={350}
              unoptimized
              aria-hidden="true"
              className="pointer-events-none hidden select-none lg:absolute lg:right-[20px] lg:top-[528px] lg:block"
            />

            {/* Stepped Staircase Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:absolute lg:left-[651px] lg:top-[551px] lg:block lg:h-[633px] lg:w-[729px]">
              {aboutData.stats.map((stat, idx) => {
                const desktopPositions = [
                  "lg:left-0 lg:top-0 lg:h-[164px] lg:border-r lg:pb-[40px]",
                  "lg:left-[182px] lg:top-[163px] lg:h-[164px] lg:border-r lg:pb-[40px]",
                  "lg:left-[364px] lg:top-[326px] lg:h-[164px] lg:border-r lg:pb-[40px]",
                  "lg:left-[546px] lg:top-[489px] lg:h-[144px] lg:pb-[20px]",
                ];
                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-[24px] border-t border-[rgba(26,29,12,0.2)] px-[20px] py-[28px] lg:absolute lg:w-[183px] lg:pt-[40px] ${desktopPositions[idx]}`}
                  >
                    <span className="text-[40px] font-light leading-[1.0] text-[#1A1D0C] lg:text-[54px]">
                      {stat.value}
                    </span>
                    <span className="text-[16px] font-normal leading-[1.4] text-[rgba(26,29,12,0.6)]">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Manifesto */}
            <p className="max-w-[996px] text-[32px] font-light leading-[1.0] text-[#1A1D0C] sm:text-[48px] lg:absolute lg:left-[20px] lg:top-[1141px] lg:text-[64px]">
              <span>{aboutData.manifestoActive}</span>
              <span className="text-[rgba(26,29,12,0.2)]">
                {aboutData.manifestoMuted}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
