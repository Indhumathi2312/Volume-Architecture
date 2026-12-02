"use client";

import Image from "next/image";
import { useState } from "react";
import { servicesData } from "@/data/services";
import { ArrowUpRightIcon } from "./Icons";

export function ServicesSection() {
  const [activeNumber, setActiveNumber] = useState(servicesData.defaultActiveNumber);

  return (
    <section id="services" className="relative w-full bg-white text-[#1A1D0C]">
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-[rgba(26,29,12,0.1)] px-4 py-16 sm:px-5 lg:min-h-[1115px] lg:px-[20px] lg:py-[100px]">
          {/* Decorative Architectural Wireframes */}
          <Image
            src="/svg/wireframe-services-right.svg"
            alt=""
            width={550}
            height={571}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-[70px] hidden select-none opacity-25 lg:block"
          />
          <Image
            src="/svg/wireframe-cta.svg"
            alt=""
            width={550}
            height={571}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 hidden -scale-x-100 select-none opacity-25 lg:block"
          />

          <div className="relative z-10 flex flex-col gap-16 lg:gap-[100px]">
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <h2 className="max-w-[500px] text-[36px] font-light leading-[1.0] tracking-[-0.025em] text-[#1A1D0C] sm:text-[48px] lg:text-[64px]">
                {servicesData.headline}
              </h2>

              <p className="text-[16px] font-normal leading-[1.4] text-[#1A1D0C]">
                {servicesData.eyebrowLead}
                <em className="italic">{servicesData.eyebrowItalic}</em>
              </p>
            </div>

            {/* Interactive Services Accordion List */}
            <div className="flex flex-col gap-10 lg:gap-[48px]">
              {servicesData.items.map((service) => {
                const isActive = service.number === activeNumber;

                if (!isActive) {
                  return (
                    <button
                      key={service.number}
                      type="button"
                      onClick={() => setActiveNumber(service.number)}
                      className="group flex w-full cursor-pointer items-baseline gap-[16px] text-left opacity-30 transition-opacity hover:opacity-75 lg:pl-[340px] xl:pl-[480px]"
                    >
                      <span className="w-[19px] shrink-0 text-[16px] font-light leading-[1.0] text-[#1A1D0C]">
                        {service.number}
                      </span>
                      <span className="font-display text-[24px] font-light leading-[1.05] text-[#1A1D0C] sm:text-[34px] lg:whitespace-nowrap lg:text-[40px]">
                        {service.title}
                      </span>
                    </button>
                  );
                }

                return (
                  <div
                    key={service.number}
                    className="flex flex-col gap-8 lg:gap-[48px]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveNumber(service.number)}
                      className="flex w-full cursor-pointer items-baseline gap-[16px] text-left lg:gap-0"
                    >
                      <span className="w-[19px] shrink-0 text-[16px] font-light leading-[1.0] text-[#1A1D0C] lg:w-[375px] xl:w-[515px]">
                        {service.number}
                      </span>
                      <span className="font-display text-[24px] font-light leading-[1.05] text-[#1A1D0C] sm:text-[34px] lg:whitespace-nowrap lg:text-[40px]">
                        {service.title}
                      </span>
                    </button>

                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                      {/* 3 Service Image Gallery */}
                      <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-3 lg:flex-1 xl:max-w-[856px]">
                        {service.galleryImages.map((imgSrc, idx) => (
                          <div
                            key={`${service.number}-img-${idx}`}
                            className="group relative h-[220px] w-full overflow-hidden border border-[rgba(26,29,12,0.08)] lg:h-[262px]"
                          >
                            <Image
                              src={imgSrc}
                              alt={`${service.title} visual ${idx + 1}`}
                              fill
                              sizes="(max-width: 640px) 100vw, 272px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Right Arrow & Description */}
                      <div className="flex flex-col justify-between gap-8 lg:h-[262px] lg:w-[240px] lg:shrink-0 lg:items-end lg:text-right xl:w-[306px]">
                        <a
                          href="#recent-project"
                          aria-label={`Explore ${service.title} works`}
                          className="inline-flex text-[#1A1D0C] transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
                        >
                          <ArrowUpRightIcon className="h-[34px] w-[34px]" />
                        </a>

                        <p className="text-[16px] font-normal leading-[1.4] text-[rgba(26,29,12,0.6)]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
