"use client";

import Image from "next/image";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import {
  type KitchenLayoutType,
  type KitchenStylePlate,
} from "@/data/kitchenData";
import {
  EditorialReveal,
  HairlineDivider,
} from "@/components/animations/EditorialMotion";
import { cn } from "@/lib/utils";

interface KitchenProjectsSectionProps {
  onSelectProject: (plate: KitchenStylePlate) => void;
}

const ARCHIVE_FILTERS: ("All" | KitchenLayoutType)[] = [
  "All",
  "Island",
  "L-Shape",
  "Parallel",
  "U-Shape",
  "G-Shape",
];

const ITEMS_PER_PAGE = 10;

export function KitchenProjectsSection({
  onSelectProject,
}: KitchenProjectsSectionProps) {
  const { cms } = useCms();
  const kitchen = cms.modular_kitchen_page;
  const services = kitchen.services || [];

  const allPlates = useMemo<KitchenStylePlate[]>(() => {
    const shortMap: Record<KitchenLayoutType, string> = {
      Island: "ISL",
      "L-Shape": "LSH",
      Parallel: "PAR",
      "U-Shape": "USH",
      "G-Shape": "GSH",
    };
    return (kitchen.collections || []).flatMap((system) => {
      const prefix = shortMap[system.category] || "KBP";
      return (system.gallery || [])
        .filter(Boolean)
        .map((imgSrc, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return {
          id: `${system.id}-style-${num}`,
          code: `${prefix}-${num} / ${system.category.toUpperCase()}`,
          title: `${system.category} Kitchen · Style ${num}`,
          layoutUsed: system.category,
          systemName: system.name,
          footprint: system.footprint,
          carcassSpec: system.carcassSpec,
          hardwareSpec: system.hardwareSpec,
          palette: system.recommendedFinishes,
          description: system.summary,
          image: imgSrc,
          alt: `${system.name} — ${system.category} modular kitchen configuration ${num}`,
        };
      });
    });
  }, [kitchen.collections]);

  const [archiveFilter, setArchiveFilter] = useState<"All" | KitchenLayoutType>(
    "All"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const archiveHeaderRef = useRef<HTMLDivElement>(null);

  const filteredPlates =
    archiveFilter === "All"
      ? allPlates
      : allPlates.filter((p) => p.layoutUsed === archiveFilter);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPlates.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedPlates = filteredPlates.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleFilterChange = (cat: "All" | KitchenLayoutType) => {
    setArchiveFilter(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    requestAnimationFrame(() => {
      const target = archiveHeaderRef.current;
      if (!target) return;
      const lenis = (
        window as unknown as {
          __lenis?: {
            scrollTo: (
              el: HTMLElement | number,
              opts?: { offset?: number; duration?: number }
            ) => void;
          };
        }
      ).__lenis;

      if (lenis) {
        lenis.scrollTo(target, { offset: -96, duration: 0.85 });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    });
  };

  return (
    <section
      id="services"
      data-theme="paper"
      className="bg-white py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <HairlineDivider className="mb-12 sm:mb-16" />

        {/* End-to-End Modular Furniture Services We Provide */}
        <EditorialReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
              {kitchen.servicesTag}
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#141414] sm:text-4xl">
              {kitchen.servicesHeading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E6E6B]">
            {kitchen.servicesLead}
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 border-t border-l border-neutral-200 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <article
              key={`${service.id}-${idx}`}
              className="flex flex-col justify-between border-b border-r border-neutral-200 bg-[#FAF9F6] p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C6055]">
                  {service.code}
                </p>
                <h3 className="mt-3 text-xl font-normal tracking-tight text-[#141414]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6E6E6B]">
                  {service.summary}
                </p>
              </div>
              <div className="mt-6 border-t border-neutral-200 pt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2C353D]">
                  {service.deliverable}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Complete 50-Style Modular Furniture Catalogue (What We Build) */}
        <div
          id="catalogue"
          ref={archiveHeaderRef}
          className="mt-20 scroll-mt-24 border-t border-neutral-200 pt-14 sm:mt-24 sm:pt-16"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C6055]">
                {kitchen.catalogueTag} · {allPlates.length} LAYOUTS
              </p>
              <h3 className="mt-2.5 text-2xl font-light tracking-[-0.02em] text-[#141414] sm:text-3xl">
                {kitchen.catalogueHeading}
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter modular furniture layouts we manufacture"
              className="flex flex-wrap items-center gap-2"
            >
              {ARCHIVE_FILTERS.map((cat) => {
                const count =
                  cat === "All"
                    ? allPlates.length
                    : allPlates.filter((p) => p.layoutUsed === cat).length;
                const isActive = archiveFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(cat)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "border-[#141414] bg-[#141414] text-[#FAF9F6]"
                        : "border-neutral-200 bg-[#FAF9F6] text-[#6E6E6B] hover:border-[#141414] hover:text-[#141414]"
                    )}
                  >
                    {cat} · {count}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {paginatedPlates.map((plate, idx) => (
              <button
                key={`${plate.id}-${idx}`}
                type="button"
                onClick={() => onSelectProject(plate)}
                className="group flex flex-col border border-neutral-200 bg-[#FAF9F6] text-left transition-colors hover:border-[#141414]"
              >
                <div className="aspect-[4/4.4] w-full overflow-hidden bg-neutral-100">
                  <Image width={1600} height={1067} sizes="(max-width: 1023px) 50vw, 25vw"
                    src={plate.image}
                    alt={plate.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-neutral-200 px-3.5 py-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6C6055]">
                      {plate.code.split(" / ")[0]}
                    </p>
                    <p className="mt-0.5 text-xs font-normal text-[#141414]">
                      {plate.layoutUsed}
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6E6E6B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#141414]" />
                </div>
              </button>
            ))}
          </div>

          {/* Architectural Pagination Bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-6 sm:flex-row">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6B]">
              {filteredPlates.length === 0
                ? "Showing 00 of 00 styles"
                : `Showing ${String(startIndex + 1).padStart(2, "0")}–${String(
                    Math.min(startIndex + ITEMS_PER_PAGE, filteredPlates.length)
                  ).padStart(2, "0")} of ${String(filteredPlates.length).padStart(
                    2,
                    "0"
                  )} styles`}
            </p>

            {totalPages > 1 && (
              <nav
                aria-label="Kitchen catalogue pagination"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  aria-label="Previous page"
                  className="inline-flex h-12 min-w-12 items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414] transition-colors hover:border-[#141414] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:min-w-0 sm:px-3.5"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const isActive = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => handlePageChange(pageNum)}
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-full border font-mono text-[11px] transition-colors sm:h-9 sm:w-9",
                          isActive
                            ? "border-[#141414] bg-[#141414] text-[#FAF9F6]"
                            : "border-neutral-200 bg-white text-[#6E6E6B] hover:border-[#141414] hover:text-[#141414]"
                        )}
                      >
                        {String(pageNum).padStart(2, "0")}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  aria-label="Next page"
                  className="inline-flex h-12 min-w-12 items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414] transition-colors hover:border-[#141414] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:min-w-0 sm:px-3.5"
                >
                  Next
                  <ArrowRight className="h-3 w-3" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
