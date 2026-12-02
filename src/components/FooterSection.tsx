"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { siteData } from "@/data/site";
import { ArrowRightIcon } from "./Icons";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative w-full overflow-hidden bg-[#1A1D0C] text-white"
    >
      <Image
        src={siteData.footer.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      {/* Progressive backdrop blur & dark radial tint matching Figma Rectangle 9669 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_53%_70%,rgba(26,29,12,0.42)_0%,rgba(26,29,12,0.72)_100%)] backdrop-blur-[18px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative flex flex-col justify-between border-x border-white/10 pt-10 lg:h-[757px] lg:pt-[52px]">
          <div>
            {/* Top Studio Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-5 text-[15px] font-normal leading-[1.4] text-white/80 sm:px-[20px] sm:text-[16px] lg:h-[62px]">
              <span className="sm:whitespace-nowrap lg:w-[249px]">{siteData.footer.location}</span>
              <span className="sm:whitespace-nowrap">{siteData.footer.copyright}</span>
              <a
                href={siteData.footer.phoneHref}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {siteData.footer.phone}
              </a>
            </div>

            {/* Navigation Columns + Newsletter Card */}
            <div className="flex flex-col border-b border-white/10 lg:flex-row lg:items-stretch">
              {/* 3 Navigation Columns */}
              <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 xl:max-w-[869px]">
                {siteData.footer.columns.map((col, idx) => (
                  <div
                    key={col.title}
                    className={`flex min-w-0 flex-col gap-[16px] border-t border-white/10 p-4 sm:border-r sm:p-[20px] lg:h-[330px] lg:pb-[60px] ${
                      idx === 0 ? "border-r" : ""
                    } ${idx === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <h3 className="text-[16px] font-medium leading-[1.4] text-white">
                      {col.title}
                    </h3>
                    <ul
                      className={
                        idx === 2
                          ? "flex flex-row flex-wrap gap-x-6 gap-y-3 sm:flex-col sm:gap-[16px]"
                          : "flex flex-col gap-[16px]"
                      }
                    >
                      {col.links.map((link) => {
                        const isExternal = link.href.startsWith("http");
                        return (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noreferrer" : undefined}
                              className="text-[16px] font-normal leading-[1.4] text-white/80 transition-colors hover:text-white"
                            >
                              {link.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* White Newsletter Card */}
              <div className="flex flex-col justify-between gap-8 bg-white p-[24px] text-[#1A1D0C] sm:p-[30px] lg:h-[331px] lg:w-[420px] lg:shrink-0 lg:gap-0 xl:w-[533px]">
                <div className="flex flex-col gap-[24px]">
                  <h3 className="text-[32px] font-light leading-[1.0] tracking-[-0.02em] text-[#1A1D0C] lg:text-[40px]">
                    {siteData.footer.newsletter.title}
                  </h3>
                  <p className="max-w-[436px] text-[16px] font-normal leading-[1.4] text-[rgba(26,29,12,0.6)]">
                    {siteData.footer.newsletter.description}
                  </p>
                </div>

                <div className="flex flex-col gap-[19px]">
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-[16px]"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder={siteData.footer.newsletter.placeholder}
                      aria-label={siteData.footer.newsletter.placeholder}
                      className="h-[54px] flex-1 border-b border-black/40 bg-transparent pl-[20px] pr-3 text-[16px] text-[#1A1D0C] outline-none placeholder:text-black/30 focus:border-[#1A1D0C]"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-[54px] w-full shrink-0 cursor-pointer items-center justify-center gap-[10px] bg-[#1A1D0C] px-[20px] py-[16px] text-[16px] font-normal leading-[1.4] text-[#DBF264] transition-opacity hover:opacity-90 sm:w-[140px]"
                    >
                      <span>{siteData.footer.newsletter.submitLabel}</span>
                      <ArrowRightIcon className="h-[14px] w-[16px]" />
                    </button>
                  </form>

                  <p className="text-[12px] font-light italic leading-[1.4] text-black/30">
                    {submitted
                      ? "Thank you for subscribing to VOLUME updates."
                      : siteData.footer.newsletter.note}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Giant VOLUME Watermark + Email Overlay */}
          <div className="relative flex h-[130px] items-end justify-center overflow-hidden px-4 pt-6 sm:h-[210px] lg:h-[312px] lg:px-[20px]">
            <p
              aria-hidden="true"
              className="font-display pointer-events-none w-full select-none bg-gradient-to-b from-white to-transparent bg-clip-text text-center text-[19vw] font-black leading-[0.78] tracking-[-0.03em] text-transparent lg:text-[320px]"
            >
              {siteData.brand}
            </p>

            <a
              href={`mailto:${siteData.footer.email}`}
              className="font-display absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-center text-[22px] font-light leading-[1.0] tracking-[-0.025em] text-white transition-colors hover:text-[#DBF264] sm:bottom-6 sm:text-[40px] lg:bottom-[36px] lg:text-[64px]"
            >
              {siteData.footer.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
