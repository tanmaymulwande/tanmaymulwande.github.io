"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function ExperienceTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const line = progressLineRef.current;
    if (!track || !line) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      line.style.transform = "scaleY(1)";
      setActiveIndex(PROFILE.experience.length - 1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.62;
      const rawProgress = (viewportAnchor - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, rawProgress));
      line.style.transform = `scaleY(${clamped})`;

      const threshold = 1 / PROFILE.experience.length;
      const idx = Math.min(
        PROFILE.experience.length - 1,
        Math.floor(clamped / (threshold * 0.85))
      );
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-cool border-y border-[#E5E8EB] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-24">
              <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                />
                03 / Experience
              </p>
              <h2 id="experience-heading" className="type-section mt-3.5">
                Professional employment history.
              </h2>
              <p className="type-body mt-4 max-w-[33ch]">
                {PROFILE.experienceLabel} across global insurance operations,
                client servicing, governance, and continuous improvement.
              </p>

              <div className="mt-8 inline-flex flex-col rounded-[16px] bg-[#FFFFFF] px-5 py-4 ring-1 ring-[#DCE4EC]">
                <span className="type-label text-[#64707D]">Experience</span>
                <span className="mt-1.5 text-[1.125rem] font-semibold tracking-[-0.015em] text-[#202B3C]">
                  {PROFILE.experienceLabel}
                </span>
              </div>
            </Reveal>
          </div>

          <div ref={trackRef} className="relative pl-8 sm:pl-11 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-[#DCE4EC] sm:left-[9px]"
            />
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="timeline-progress-rail absolute bottom-2 left-[7px] top-2 w-[2px] origin-top rounded-full will-change-transform sm:left-[9px]"
              style={{ transform: "scaleY(0)" }}
            />

            <div className="flex flex-col gap-14 sm:gap-16">
              {PROFILE.experience.map((item, idx) => {
                const isReached = idx <= activeIndex;
                return (
                  <Reveal key={item.id} delay={idx * 80} className="relative">
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute -left-8 top-1.5 flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#FFFFFF] ring-1 transition-all duration-300 sm:-left-11 sm:h-[20px] sm:w-[20px]",
                        isReached ? "ring-[#202B3C]/35" : "ring-[#DCE4EC]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "h-[6px] w-[6px] rounded-full transition-[background-color,transform] duration-300 sm:h-[8px] sm:w-[8px]",
                          isReached
                            ? "scale-100 bg-[#202B3C]"
                            : "scale-75 bg-[#B8C4D0]",
                        ].join(" ")}
                      />
                    </span>

                    <div className="border-b border-[#DCE4EC] pb-11 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-[0.75rem] font-medium text-[#64707D] tabular-nums">
                            {item.index}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-[#FFFFFF] px-3 py-1 text-[0.75rem] font-medium text-[#202B3C] ring-1 ring-[#DCE4EC] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <span className="type-label text-[#64707D]">
                          {item.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-[1.24] tracking-[-0.02em] text-[#202B3C]">
                        {item.company}
                      </h3>
                      <p className="mt-1 text-[0.96875rem] font-medium text-[#20242A]">
                        {item.role}
                      </p>

                      <p className="type-body mt-4 max-w-[60ch]">
                        {item.summary}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#DCE4EC] pt-5">
                        {item.responsibilities.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3.5 text-[0.9375rem] leading-[1.6] text-[#20242A]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.65rem] h-[2px] w-3 shrink-0 rounded-full bg-[#A68B61]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {item.recognition && (
                        <div className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] px-4 py-2 ring-1 ring-[#DCE4EC]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                          />
                          <span className="type-label text-[#64707D]">
                            Recognition
                          </span>
                          <span className="text-[0.8125rem] font-medium text-[#202B3C]">
                            {item.recognition}
                          </span>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
