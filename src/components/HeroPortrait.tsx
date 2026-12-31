"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROFILE } from "@/lib/profile";

export function HeroPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const aura = auraRef.current;
    if (!frame || !aura) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 900);
      frame.style.transform = `translate3d(0, ${(y * 0.04).toFixed(2)}px, 0)`;
      aura.style.transform = `translate3d(0, ${(y * -0.02).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hero-plate relative mx-auto w-full max-w-[380px] pb-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]">
      {/* Subtle neutral cool blue-grey studio backdrop */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="portrait-aura pointer-events-none absolute -bottom-2 -right-4 left-6 top-6 rounded-[34px] will-change-transform"
      />

      <div ref={frameRef} className="relative will-change-transform">
        <div className="rounded-[30px] bg-[#FFFFFF] p-2 shadow-[0_26px_64px_-34px_rgba(32,43,60,0.22),0_10px_24px_-14px_rgba(32,43,60,0.08)] ring-1 ring-[#E5E8EB]">
          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#ECEAE6]">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.portraitAlt}
              fill
              priority
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 380px, 90vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-black/5"
            />
          </figure>
        </div>

        <div className="absolute -bottom-4 left-5 right-5 flex items-center justify-between rounded-full bg-white/95 px-4 py-2.5 shadow-[0_10px_28px_-14px_rgba(32,43,60,0.16)] ring-1 ring-[#E5E8EB] backdrop-blur-md sm:left-6 sm:right-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#A68B61]"
            />
            <span className="text-[0.75rem] font-medium text-[#202B3C]">
              Arthur J. Gallagher &amp; Co.
            </span>
          </div>
          <span className="text-[0.75rem] font-medium text-[#64707D] tabular-nums">
            2021 – Present
          </span>
        </div>
      </div>
    </div>
  );
}
