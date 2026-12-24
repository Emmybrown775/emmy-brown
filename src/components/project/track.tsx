"use client";

import { useEffect, useRef } from "react";
import { HappyRobot } from "../shapes";
import { buildPath, pointAt, type Box, type Sample } from "./path";

/**
 * Lays the path behind the stops and lets the robot ride it as you scroll.
 * It finds the stops by their data-toy and data-stop attributes.
 */
export function Track({ children }: { children: React.ReactNode }) {
  const lane = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const dots = useRef<SVGPathElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const wheel = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = lane.current!;
    const robot = rider.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let samples: Sample[] = [];
    let raf = 0;

    const ride = () => {
      raf = 0;
      if (!samples.length) return;
      const top = el.getBoundingClientRect().top;
      const middle = Math.min(innerHeight, 1100) * 0.5;
      // He starts at the start whatever the screen size, then catches up to the middle of the screen.
      const goal = Math.min(middle - top, samples[0].y + scrollY * 2, el.offsetHeight * 0.97);
      const p = pointAt(samples, calm.matches ? 0 : goal);
      // He hangs below the start of the path, waits until it reaches his wheel, then rolls.
      const h = robot.offsetHeight;
      const lifted = Math.min(p.y - samples[0].y, h * 0.84);
      robot.style.transform = `translate(${(p.x - robot.offsetWidth / 2).toFixed(1)}px, ${(p.y - h * 0.04 - lifted).toFixed(1)}px)`;
      const radius = (h * 80) / 350;
      wheel.current!.setAttribute(
        "transform",
        `rotate(${((Math.max(0, p.far - lifted) / radius) * 57.3).toFixed(1)} 0 -80)`,
      );
    };
    const schedule = () => {
      raf ||= requestAnimationFrame(ride);
    };

    const box = (n: HTMLElement): Box => ({
      left: n.offsetLeft,
      top: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight,
    });
    const lay = () => {
      const toy = el.querySelector<HTMLElement>("[data-toy]")!;
      const stops = [...el.querySelectorAll<HTMLElement>("[data-stop]")];
      const path = buildPath(
        { width: el.offsetWidth, height: el.offsetHeight },
        box(toy),
        stops.map((s) => ({ ...box(s), side: s.dataset.stop! })),
        robot.offsetWidth / 2,
      );
      samples = path.samples;
      road.current!.setAttribute("d", path.d);
      dots.current!.setAttribute("d", path.d);
      robot.style.visibility = "visible";
      ride();
    };

    const watch = new ResizeObserver(lay);
    watch.observe(el);
    el.querySelectorAll("[data-toy], [data-stop]").forEach((n) => watch.observe(n));
    lay();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    calm.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      calm.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div
      ref={lane}
      className="relative mx-auto flow-root max-w-[1240px] px-[clamp(20px,4vw,40px)] pt-[clamp(150px,15vw,230px)]"
    >
      <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round">
        <path ref={road} stroke="var(--color-path)" strokeWidth="26" />
        <path ref={dots} stroke="var(--color-green)" strokeWidth="4" strokeDasharray="2 14" />
      </svg>
      <div
        ref={rider}
        data-rider
        className="pointer-events-none invisible absolute top-0 left-0 z-[1] w-[clamp(86px,11vw,150px)] will-change-transform"
      >
        <svg aria-hidden="true" viewBox="-130 -346 300 350" className="block w-full">
          <HappyRobot wheelRef={wheel} />
        </svg>
      </div>
      {children}
    </div>
  );
}
