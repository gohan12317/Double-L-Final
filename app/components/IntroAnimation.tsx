"use client";

import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const SEEN_COOKIE = "dll-intro-seen=1; path=/; SameSite=Lax";

export default function IntroAnimation() {
  const [finished, setFinished] = useState(false);

  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || document.documentElement.classList.contains("intro-seen")) {
      setFinished(true);
      return;
    }

    const overlay = document.querySelector<HTMLElement>("[data-intro-overlay]");
    const copy = document.querySelector<HTMLElement>("[data-intro-copy]");
    if (!overlay || !copy) return;

    const reveals = gsap.utils.toArray<HTMLElement>(".intro-reveal");
    const media = document.querySelector<HTMLElement>(".intro-hero-media");

    gsap.set("[data-intro-label]", { autoAlpha: 0, y: 14 });
    gsap.set("[data-intro-title]", { yPercent: 120 });
    gsap.set("[data-intro-line]", { scaleX: 0, transformOrigin: "left center" });
    gsap.set("[data-intro-sub]", { autoAlpha: 0, y: 12 });
    if (reveals.length) gsap.set(reveals, { autoAlpha: 0, y: 32 });
    if (media) gsap.set(media, { scale: 1.08, transformOrigin: "center center" });

    const finish = () => {
      document.cookie = SEEN_COOKIE;
      document.documentElement.classList.add("intro-seen");
    };

    const tl = gsap.timeline({ onComplete: finish });

    tl.to("[data-intro-label]", {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
    })
      .to(
        "[data-intro-title]",
        { yPercent: 0, duration: 0.9, ease: "power4.out" },
        "-=0.15",
      )
      .to(
        "[data-intro-line]",
        { scaleX: 1, duration: 0.55, ease: "power3.inOut" },
        "-=0.4",
      )
      .to(
        "[data-intro-sub]",
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
        "-=0.25",
      )
      .to({}, { duration: 0.4 })
      .to(copy, { autoAlpha: 0, y: -24, duration: 0.35, ease: "power2.in" })
      .to(
        overlay,
        { yPercent: -100, duration: 1.05, ease: "power4.inOut" },
        "-=0.05",
      );

    if (reveals.length) {
      tl.to(
        reveals,
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.85,
          ease: "power3.out",
        },
        "-=0.62",
      );
    }

    if (media) {
      tl.to(media, { scale: 1, duration: 1.35, ease: "power2.out" }, "<");
    }
  });

  if (finished) return null;

  return (
    <div
      data-intro-overlay
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0e0c0b] text-white"
      aria-hidden="true"
    >
      <div data-intro-copy className="flex flex-col items-center px-6 text-center">
        <p
          data-intro-label
          className="text-[11px] font-bold uppercase tracking-[0.38em] text-white/55"
        >
          Cebu · Since 2010
        </p>
        <div className="mt-5 overflow-hidden">
          <p
            data-intro-title
            className="text-[clamp(3.4rem,10vw,7.5rem)] font-black leading-none tracking-tight"
          >
            DOUBLE L
          </p>
        </div>
        <div data-intro-line className="mt-6 h-px w-28 bg-[#A82020]" />
        <p
          data-intro-sub
          className="mt-4 text-[11px] font-bold uppercase tracking-[0.46em] text-white/70"
        >
          Builders Inc.
        </p>
      </div>
    </div>
  );
}
