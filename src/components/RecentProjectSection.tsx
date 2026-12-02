"use client";

import Image from "next/image";
import { useState } from "react";
import { projectsData } from "@/data/projects";
import { ChevronDoubleIcon } from "./Icons";

export function RecentProjectSection() {
  const [projectIndex, setProjectIndex] = useState(projectsData.defaultActiveIndex);
  const [activeFloor, setActiveFloor] = useState<"1st" | "2nd">("1st");
  const [slideIndex, setSlideIndex] = useState(
    projectsData.items[projectsData.defaultActiveIndex].defaultSlideIndex
  );

  const project = projectsData.items[projectIndex];
  const hasPrev = projectIndex > 0;
  const hasNext = projectIndex < projectsData.items.length - 1;

  const selectProject = (nextIndex: number) => {
    setProjectIndex(nextIndex);
    setSlideIndex(projectsData.items[nextIndex].defaultSlideIndex);
  };

  return (
    <section
      id="recent-project"
      className="relative w-full bg-white text-[#1A1D0C]"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-5">
        <div className="relative overflow-hidden border-x border-[rgba(26,29,12,0.1)] px-4 py-16 sm:px-5 lg:h-[947px] lg:px-[20px] lg:py-[100px]">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            <p className="shrink-0 text-[16px] font-normal leading-[1.4] text-[#1A1D0C]">
              {projectsData.eyebrowLead}
              <em className="italic">{projectsData.eyebrowItalic}</em>
            </p>

            <div className="flex w-full max-w-[959px] flex-col">
              <h2 className="text-[36px] font-light leading-[1.0] tracking-[-0.025em] text-[#1A1D0C] sm:text-[48px] lg:text-[64px]">
                {projectsData.quoteLine1}
              </h2>
              <p className="font-display mt-2 text-[36px] font-light leading-[1.0] tracking-[-0.025em] text-[#1A1D0C] sm:text-[48px] lg:mt-0 lg:text-right lg:text-[64px]">
                {projectsData.quoteLine2}
              </p>
            </div>
          </div>

          {/* 3-Column Showcase */}
          <div className="mt-16 flex flex-col gap-8 lg:mt-[100px] lg:flex-row lg:items-end lg:gap-6 xl:gap-[40px]">
            {/* 1. Floorplan Card */}
            <div className="flex w-full flex-col lg:w-[240px] lg:shrink-0 xl:w-[269px]">
              <div className="inline-flex h-[38px] w-fit items-center border border-[#E8E8E7] p-[4px]">
                {projectsData.floorTabs.map((tab) => {
                  const isTabActive = activeFloor === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFloor(tab.id)}
                      className={`h-[30px] cursor-pointer whitespace-nowrap px-[10px] py-[5px] text-[14px] font-normal leading-[1.4] transition-colors ${
                        isTabActive
                          ? "bg-[#DBF264] text-[#1A1D0C]"
                          : "bg-transparent text-[rgba(26,29,12,0.6)] hover:text-[#1A1D0C]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="-mt-px flex h-[351px] w-full items-center justify-center overflow-hidden border border-[rgba(26,29,12,0.1)] bg-white">
                <Image
                  src="/svg/floorplan.svg"
                  alt={`${project.name} ${activeFloor} floor plan`}
                  width={222}
                  height={270}
                  unoptimized
                  className={`transition-transform duration-300 ${
                    activeFloor === "2nd" ? "-scale-x-100 opacity-85" : ""
                  }`}
                />
              </div>
            </div>

            {/* 2. Specs Table */}
            <div className="flex w-full flex-col lg:min-w-0 lg:flex-1 xl:max-w-[409px]">
              {project.specs.map((row) => (
                <div
                  key={row.label}
                  className="flex h-[64px] items-center justify-between gap-4 border-b border-[rgba(26,29,12,0.1)] text-[15px] font-normal leading-[1.4] lg:h-[70px] xl:text-[16px]"
                >
                  <span className="text-[rgba(26,29,12,0.6)]">{row.label}</span>
                  <span className="text-right text-[#1A1D0C]">{row.value}</span>
                </div>
              ))}
            </div>

            {/* 3. Main Image Gallery + Vertical Indicator Bars */}
            <div className="relative h-[320px] w-full overflow-hidden border border-[rgba(26,29,12,0.08)] lg:h-[420px] lg:flex-[1.35] xl:w-[602px] xl:flex-none">
              <Image
                src={project.galleryImages[slideIndex] ?? project.galleryImages[0]}
                alt={`${project.name} architectural view ${slideIndex + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 602px"
                className="object-cover transition-all duration-500"
              />
              <div
                aria-label="Project gallery slides"
                className="absolute right-[14px] top-[14px] z-10 flex flex-col gap-[4px] bg-white/75 p-1.5 backdrop-blur-sm"
              >
                {project.galleryImages.map((_, idx) => {
                  const isSlideActive = idx === slideIndex;
                  return (
                    <button
                      key={`slide-${idx}`}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View slide ${idx + 1} for ${project.name}`}
                      className={`w-[10px] cursor-pointer transition-all ${
                        isSlideActive
                          ? "h-[32px] bg-[#1A1D0C]"
                          : "h-[10px] bg-[rgba(26,29,12,0.28)] hover:bg-[rgba(26,29,12,0.6)]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Pagination Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[16px] font-normal leading-[1.4] lg:mt-[32px]">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && selectProject(projectIndex - 1)}
              className={`inline-flex items-center gap-[12px] transition-opacity ${
                hasPrev
                  ? "cursor-pointer text-[#1A1D0C] hover:opacity-75"
                  : "cursor-default text-[rgba(26,29,12,0.6)] opacity-40"
              }`}
            >
              <ChevronDoubleIcon direction="left" className="h-[14px] w-[18px]" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-[17px]">
              {projectsData.items.map((item, idx) => {
                const isSelected = idx === projectIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => selectProject(idx)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "text-[#1A1D0C]"
                        : "text-[rgba(26,29,12,0.3)] hover:text-[#1A1D0C]"
                    }`}
                  >
                    {item.number}
                  </button>
                );
              })}
              <span className="text-[rgba(26,29,12,0.3)]">...</span>
              <a
                href="#services"
                className="text-[rgba(26,29,12,0.3)] transition-colors hover:text-[#1A1D0C]"
              >
                View all project
              </a>
            </div>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && selectProject(projectIndex + 1)}
              className={`inline-flex items-center gap-[12px] transition-opacity ${
                hasNext
                  ? "cursor-pointer text-[#1A1D0C] hover:opacity-75"
                  : "cursor-default text-[rgba(26,29,12,0.6)] opacity-40"
              }`}
            >
              <span>Next</span>
              <ChevronDoubleIcon direction="right" className="h-[14px] w-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
