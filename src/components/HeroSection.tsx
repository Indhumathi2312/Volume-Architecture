"use client";

import Image from "next/image";
import { useState } from "react";
import { heroData } from "@/data/hero";
import { siteData } from "@/data/site";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(heroData.defaultActiveIndex);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeItem = heroData.showcaseItems[activeIndex];
  const itemsBefore = heroData.showcaseItems.slice(0, activeIndex);
  const itemsAfter = heroData.showcaseItems.slice(activeIndex + 1);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#1A1D0C] text-white"
    >
      {/* Full-bleed architectural hero photography + editorial contrast scrim */}
      <Image
        src={heroData.backgroundImage}
        alt="VOLUME contemporary architectural residence at twilight"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,20,10,0.48)_0%,rgba(18,20,10,0.34)_48%,rgba(18,20,10,0.58)_100%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="border-x border-white/10">
          {/* Header / Navbar */}
          <header className="border-b border-white/10 px-4 py-6 sm:px-5 lg:h-[190px]">
            <div className="flex items-start justify-between gap-6">
              <div className="flex items-start gap-8 lg:gap-0">
                <a
                  href="#hero"
                  className="text-[28px] font-black leading-none tracking-[-0.02em] text-white sm:text-[35.17px] lg:w-[408px]"
                >
                  {siteData.brand}
                </a>

                <div className="hidden whitespace-nowrap text-[16px] leading-[1.4] text-white/80 md:block lg:w-[471px]">
                  {siteData.studioMeta.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="hidden items-start gap-16 md:flex lg:gap-[200px]">
                <nav aria-label="Primary navigation" className="flex flex-col gap-2 whitespace-nowrap text-[16px] leading-[1.4]">
                  {siteData.navPrimary.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={
                        item.active
                          ? "font-semibold text-white transition-colors"
                          : "font-normal text-white/80 transition-colors hover:text-white"
                      }
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <nav aria-label="Secondary navigation" className="flex flex-col gap-2 whitespace-nowrap text-[16px] leading-[1.4]">
                  {siteData.navSecondary.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="font-normal text-white/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="border border-white/25 px-3 py-1.5 text-sm font-medium text-white md:hidden"
              >
                {mobileMenuOpen ? "Close" : "Menu"}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-[15px] md:hidden">
                <div className="flex flex-col gap-2">
                  {siteData.navPrimary.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={item.active ? "font-semibold text-white" : "text-white/80"}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  {siteData.navSecondary.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white/80"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* Hero Body */}
          <div className="flex flex-col justify-between gap-12 px-4 pb-10 pt-10 sm:px-5 lg:min-h-[710px] lg:flex-row lg:items-stretch lg:gap-0 lg:px-0 lg:py-0">
            {/* Left Copy & CTAs */}
            <div className="flex flex-col justify-between gap-12 lg:w-[807px] lg:pb-[40px] lg:pl-[20px] lg:pt-[54px]">
              <div className="flex flex-col gap-8 lg:gap-[48px]">
                <h1 className="max-w-[787px] text-[40px] font-light leading-[1.0] text-white sm:text-[72px] lg:text-[107px]">
                  {heroData.headlineLead}
                  <em className="font-light italic">{heroData.headlineItalic}</em>
                </h1>

                <p className="max-w-[402px] text-[16px] font-normal leading-[1.4] text-white/80">
                  {heroData.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[12px]">
                <a
                  href={heroData.primaryCta.href}
                  className="inline-flex h-[54px] items-center gap-[10px] bg-[#DBF264] px-[20px] py-[16px] text-[16px] font-normal leading-[1.4] text-black transition-opacity hover:opacity-90"
                >
                  <span>{heroData.primaryCta.label}</span>
                  <ArrowRightIcon className="h-[14px] w-[16px]" />
                </a>

                <a
                  href={heroData.secondaryCta.href}
                  className="inline-flex h-[54px] items-center px-[20px] py-[16px] text-[16px] font-normal leading-[1.4] text-white/60 transition-colors hover:text-white"
                >
                  {heroData.secondaryCta.label}
                </a>
              </div>
            </div>

            {/* Right Showcase Switcher */}
            <div className="relative flex flex-col items-end gap-[16px] lg:w-[417px] lg:pb-[40px] lg:pr-[20px] lg:pt-[54px]">
              {/* Vertical active lime rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-[145px] hidden h-[338px] w-px bg-[#DBF264] lg:block"
              />

              {itemsBefore.map((item) => {
                const idx = heroData.showcaseItems.findIndex((p) => p.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.title}`}
                    className="group relative h-[75px] w-[75px] shrink-0 cursor-pointer overflow-hidden border border-white/20 transition-transform hover:scale-[1.03]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="75px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                );
              })}

              {/* Expanded Featured Project Card */}
              <div className="flex w-full max-w-[397px] flex-col gap-[16px]">
                <div className="relative h-[242px] w-full overflow-hidden border border-white/15">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 397px"
                    className="object-cover transition-transform duration-500"
                  />
                </div>

                <div className="flex flex-col gap-[7px]">
                  <a
                    href={activeItem.href}
                    className="group flex items-center justify-between gap-2 text-[24px] font-normal leading-[1.4] text-white"
                  >
                    <span>{activeItem.title}</span>
                    <ArrowUpRightIcon className="h-[14px] w-[14px] shrink-0 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <p className="text-[16px] font-normal leading-[1.4] text-white/80">
                    {activeItem.description}
                  </p>
                </div>
              </div>

              {itemsAfter.map((item) => {
                const idx = heroData.showcaseItems.findIndex((p) => p.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.title}`}
                    className="group relative h-[75px] w-[75px] shrink-0 cursor-pointer overflow-hidden border border-white/20 transition-transform hover:scale-[1.03]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="75px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 34px extension matching 934px Figma hero frame below 900px border box */}
      <div className="hidden h-[34px] w-full lg:block" />
    </section>
  );
}
