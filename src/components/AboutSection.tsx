import Image from "next/image";
import { aboutData } from "@/data/about";

export function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white text-[#1A1D0C]">
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-[rgba(26,29,12,0.1)] px-4 py-16 sm:px-5 min-[1380px]:h-[1414px] min-[1380px]:px-0 min-[1380px]:py-0">
          {/* Desktop exact overlapping layout at 1380px+; responsive flow below */}
          <div className="flex flex-col gap-12 min-[1380px]:block">
            {/* Top Row: Eyebrow + Headline */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start min-[1380px]:absolute min-[1380px]:left-[20px] min-[1380px]:right-[20px] min-[1380px]:top-[100px]">
              <p className="text-[16px] font-normal leading-[1.4] text-[#1A1D0C]">
                {aboutData.eyebrowLead}
                <em className="italic">{aboutData.eyebrowItalic}</em>
              </p>

              <h2 className="max-w-[705px] text-[36px] font-light leading-[1.0] tracking-[-0.025em] text-[#1A1D0C] sm:text-[48px] lg:text-right lg:text-[56px] min-[1380px]:text-[64px]">
                {aboutData.headline}
              </h2>
            </div>

            {/* Middle Visual Photography */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end min-[1380px]:absolute min-[1380px]:left-[20px] min-[1380px]:top-[305px]">
              <div className="relative h-[420px] w-full overflow-hidden border border-[rgba(26,29,12,0.08)] sm:h-[540px] sm:w-[380px] min-[1380px]:h-[696px] min-[1380px]:w-[480px]">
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
              className="pointer-events-none hidden select-none min-[1380px]:absolute min-[1380px]:right-[20px] min-[1380px]:top-[528px] min-[1380px]:block"
            />

            {/* Stepped Staircase Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 min-[1380px]:absolute min-[1380px]:left-[651px] min-[1380px]:top-[551px] min-[1380px]:block min-[1380px]:h-[633px] min-[1380px]:w-[729px]">
              {aboutData.stats.map((stat, idx) => {
                const desktopPositions = [
                  "min-[1380px]:left-0 min-[1380px]:top-0 min-[1380px]:h-[164px] min-[1380px]:border-r min-[1380px]:pb-[40px]",
                  "min-[1380px]:left-[182px] min-[1380px]:top-[163px] min-[1380px]:h-[164px] min-[1380px]:border-r min-[1380px]:pb-[40px]",
                  "min-[1380px]:left-[364px] min-[1380px]:top-[326px] min-[1380px]:h-[164px] min-[1380px]:border-r min-[1380px]:pb-[40px]",
                  "min-[1380px]:left-[546px] min-[1380px]:top-[489px] min-[1380px]:h-[144px] min-[1380px]:pb-[20px]",
                ];
                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col gap-[24px] border-t border-[rgba(26,29,12,0.2)] px-[20px] py-[28px] min-[1380px]:absolute min-[1380px]:w-[183px] min-[1380px]:pt-[40px] ${desktopPositions[idx]}`}
                  >
                    <span className="font-display text-[40px] font-light leading-[1.0] tracking-[-0.02em] text-[#1A1D0C] min-[1380px]:text-[54px]">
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
            <p className="font-display max-w-[996px] text-[32px] font-light leading-[1.05] tracking-[-0.025em] text-[#1A1D0C] sm:text-[48px] min-[1380px]:absolute min-[1380px]:left-[20px] min-[1380px]:top-[1141px] min-[1380px]:text-[64px]">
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
