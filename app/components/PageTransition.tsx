"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const firstLoad = useRef(true);
  const content = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // The first paint is the intro's job. This only runs after a navbar click.
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }

    window.scrollTo(0, 0);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!content.current || !line.current) return;

    const tl = gsap.timeline();

    // 1. A red line draws across, starting just under the navbar.
    tl.fromTo(
      line.current,
      { scaleX: 0, autoAlpha: 1 },
      { scaleX: 1, duration: 0.4, ease: "power2.inOut" },
    ).to(line.current, { autoAlpha: 0, duration: 0.25 });

    // 2. The new page rises into place while that line is still drawing.
    // The number 0.12 means "start 0.12 seconds after the timeline begins."
    tl.fromTo(
      content.current,
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "opacity,visibility,transform",
      },
      0.12,
    );
  }, { dependencies: [pathname] });

  return (
    <div className="relative flex flex-1 flex-col">
      <div
        ref={line}
        data-page-line
        className="pointer-events-none absolute inset-x-0 top-0 z-40 h-0.5 origin-left scale-x-0 bg-[#A82020]"
      />
      <div ref={content} data-page-content className="flex flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}
