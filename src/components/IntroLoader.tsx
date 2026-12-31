"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/lib/profile";

const SESSION_KEY = "tm_corp_apple_intro_v6";

export function IntroLoader() {
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    const html = document.documentElement;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const hasHash = Boolean(
      window.location.hash && window.location.hash !== "#home"
    );

    if (prefersReduced || alreadySeen || hasHash) {
      html.dataset.ready = "true";
      setPhase("done");
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore restricted storage contexts
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
      html.dataset.ready = "true";
    }, 960);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1500);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      data-intro-loader="true"
      aria-label="Loading Tanmay Mulwande executive portfolio"
      className={[
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF]",
        "transition-[opacity,transform] duration-[520ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
        phase === "exiting"
          ? "pointer-events-none -translate-y-2 opacity-0"
          : "opacity-100 translate-y-0",
      ].join(" ")}
    >
      <div className="relative z-10 flex flex-col items-center gap-6 px-6">
        <div className="intro-monogram-anim relative flex h-20 w-20 items-center justify-center rounded-[20px] bg-[#202B3C] shadow-[0_14px_38px_-18px_rgba(32,43,60,0.28)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[15px] border border-[#A68B61]/45"
          />
          <span
            className="text-[1.65rem] font-semibold tracking-[-0.03em] text-[#FFFFFF]"
            style={{ lineHeight: 1 }}
          >
            {PROFILE.monogram}
          </span>
        </div>

        <div className="intro-wordmark-anim text-center">
          <p className="type-label text-[#202B3C] tracking-[0.18em]">
            {PROFILE.name}
          </p>
          <p className="mt-1.5 text-[0.75rem] font-normal text-[#64707D]">
            P&amp;C Insurance Operations
          </p>
        </div>

        <div className="mt-1 h-[2px] w-40 overflow-hidden rounded-full bg-[#DCE4EC]">
          <div className="intro-progress-fill h-full w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
