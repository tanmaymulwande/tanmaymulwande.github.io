"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { NAV_ITEMS, PROFILE } from "@/lib/profile";

const TOP_SHOW_THRESHOLD = 48;
const HIDE_SCROLL_THRESHOLD = 100;
const DELTA_THRESHOLD = 8;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navListRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const lastScrollYRef = useRef(0);
  const mobileOpenRef = useRef(false);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
    if (mobileOpen) {
      setHidden(false);
      lastScrollYRef.current = Math.max(0, window.scrollY);
    }
  }, [mobileOpen]);

  const syncIndicator = useCallback((id: string) => {
    const container = navListRef.current;
    const target = itemRefs.current[id];
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    if (!target) {
      indicator.style.opacity = "0";
      return;
    }

    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const left = tRect.left - cRect.left;
    const width = tRect.width;

    indicator.style.width = `${width}px`;
    indicator.style.transform = `translate3d(${left}px, 0, 0)`;
    indicator.style.opacity = "1";
  }, []);

  useEffect(() => {
    syncIndicator(activeId);
    const onResize = () => syncIndicator(activeId);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, syncIndicator]);

  useEffect(() => {
    let rafId = 0;
    lastScrollYRef.current = Math.max(0, window.scrollY);
    setScrolled(lastScrollYRef.current > 36);

    const update = () => {
      rafId = 0;
      const currentY = Math.max(0, window.scrollY);

      setScrolled((prev) => {
        const next = currentY > 36;
        return prev === next ? prev : next;
      });

      if (mobileOpenRef.current || currentY <= TOP_SHOW_THRESHOLD) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < DELTA_THRESHOLD) return;

      if (delta > 0 && currentY > HIDE_SCROLL_THRESHOLD) {
        setHidden(true);
      } else if (delta < 0) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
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

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        }

        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80;
        if (nearBottom) {
          setActiveId("contact");
          return;
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: "-26% 0px -48% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex w-full max-w-[100vw] justify-center px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        data-hidden={hidden && !mobileOpen ? "true" : "false"}
        onFocusCapture={() => setHidden(false)}
        className={[
          "nav-glass nav-autohide pointer-events-auto flex w-full max-w-[1080px] items-center justify-between rounded-full px-4 py-2 lg:w-auto lg:justify-start lg:gap-2 lg:px-2.5 lg:py-1.5",
          scrolled ? "nav-glass-scrolled" : "",
        ].join(" ")}
      >
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3 text-[#202B3C] transition-opacity duration-200 hover:opacity-80"
          aria-label="Tanmay Mulwande — Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#202B3C] text-[0.6875rem] font-semibold tracking-[-0.02em] text-[#FFFFFF]">
            {PROFILE.monogram}
          </span>
          <span className="text-[0.875rem] font-medium tracking-[-0.01em] text-[#202B3C] lg:hidden">
            {PROFILE.name}
          </span>
        </a>

        <div
          ref={navListRef}
          className="relative hidden items-center lg:flex"
          role="list"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-full rounded-full bg-[#F4F5F6] opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ border: "1px solid #E5E8EB" }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={[
                  "relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.8125rem] tracking-[-0.01em] transition-colors duration-200",
                  isActive
                    ? "font-medium text-[#202B3C]"
                    : "font-normal text-[#64707D] hover:text-[#202B3C]",
                ].join(" ")}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
          className="ml-2 hidden shrink-0 items-center rounded-full bg-[#202B3C] px-3.5 py-1.5 text-[0.75rem] font-medium tracking-[-0.01em] text-[#FFFFFF] transition-[background-color,transform] duration-150 hover:bg-[#2B394E] active:scale-[0.97] lg:inline-flex"
        >
          Resume
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E8EB] bg-[#FFFFFF]/90 text-[#202B3C] transition-transform duration-150 active:scale-[0.95] lg:hidden"
        >
          <span className="relative block h-3 w-3.5">
            <span
              className={[
                "absolute left-0 block h-[1.35px] w-full rounded-full bg-[#202B3C] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                mobileOpen ? "top-[5.25px] rotate-45" : "top-[1.5px]",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 block h-[1.35px] w-full rounded-full bg-[#202B3C] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                mobileOpen ? "top-[5.25px] -rotate-45" : "bottom-[1.5px]",
              ].join(" ")}
            />
          </span>
        </button>
      </nav>

      <div
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
        className={[
          "fixed inset-0 z-40 bg-[#202B3C]/18 backdrop-blur-[2px] transition-opacity duration-250 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={[
          "nav-glass fixed inset-x-4 top-[4.6rem] z-50 rounded-[22px] p-3 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] lg:hidden",
          mobileOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
        ].join(" ")}
        style={{ transformOrigin: "top center" }}
      >
        <div className="flex flex-col divide-y divide-[#E5E8EB]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                tabIndex={mobileOpen ? 0 : -1}
                aria-current={isActive ? "true" : undefined}
                className="flex items-center justify-between px-3 py-3 text-[0.9375rem] tracking-[-0.01em]"
              >
                <span
                  className={
                    isActive
                      ? "font-medium text-[#202B3C]"
                      : "font-normal text-[#64707D]"
                  }
                >
                  {item.label}
                </span>
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A68B61]" />
                )}
              </a>
            );
          })}
        </div>
        <div className="mt-2 border-t border-[#E5E8EB] pt-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            tabIndex={mobileOpen ? 0 : -1}
            className="btn-primary w-full"
            onClick={() => setMobileOpen(false)}
          >
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
