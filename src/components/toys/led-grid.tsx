"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";
import { Opening, toyFrame } from "../project/opening";

const SIZE = 8;
/** The heart from the finger arcade drawing. */
const HEART = [".##..##.", "########", "########", "########", ".######.", "..####..", "...##...", "........"].join("");
const FADE_SECONDS = 1.1;
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** Finger arcade: point at an LED and it lights, leaving a trail that fades. */
export function LedGrid({ project }: { project: Pick<Project, "opening" | "links"> }) {
  const panel = useRef<SVGSVGElement>(null);
  const grid = useRef<ReturnType<typeof runGrid>>(null);

  useEffect(() => {
    const g = runGrid(panel.current!);
    grid.current = g;
    return g.destroy;
  }, []);

  return (
    <Opening
      project={project}
      toy={
        <svg
          ref={panel}
          tabIndex={0}
          role="application"
          aria-label="LED panel showing a heart. Point at the lights, or use the arrow keys, to leave a trail."
          viewBox="30 4 180 200"
          onPointerDown={(e) => {
            // Let a finger slide from light to light.
            e.currentTarget.setPointerCapture(e.pointerId);
            grid.current?.point(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => grid.current?.point(e.clientX, e.clientY)}
          onPointerUp={(e) => e.pointerType !== "mouse" && grid.current?.leave()}
          onPointerCancel={() => grid.current?.leave()}
          onPointerLeave={() => grid.current?.leave()}
          onBlur={() => grid.current?.leave()}
          onKeyDown={(e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            const by = ARROWS[e.key];
            if (!by) return;
            e.preventDefault();
            grid.current?.step(by);
          }}
          className={`${toyFrame} touch-none select-none`}
        >
          <rect x="62" y="188" width="26" height="12" rx="3" fill="#76827D" />
          <rect x="152" y="188" width="26" height="12" rx="3" fill="#76827D" />
          <rect x="40" y="28" width="160" height="160" rx="14" fill="#454E50" />
          <rect x="50" y="38" width="140" height="140" rx="8" fill="#0E1112" />
          <rect x="96" y="10" width="48" height="20" rx="8" fill="var(--color-white)" />
          <circle cx="120" cy="20" r="6" fill="#0E1112" />
          {[...HEART].map((c, i) => {
            const box = { x: 58 + (i % SIZE) * 16, y: 46 + Math.floor(i / SIZE) * 16, width: 11, height: 11, rx: 3 };
            return (
              <g key={i}>
                <rect {...box} fill="#263034" />
                <rect {...box} data-led fill="var(--color-screen)" opacity={c === "#" ? 1 : 0} />
              </g>
            );
          })}
        </svg>
      }
    />
  );
}

function runGrid(panel: SVGSVGElement) {
  const leds = [...panel.querySelectorAll<SVGRectElement>("[data-led]")];
  const light = [...HEART].map((c) => (c === "#" ? 1 : 0) as number);
  /** The light being pointed at, which stays on. */
  let held = -1;
  let cursor: [number, number] = [3, 3];
  let raf = 0;
  let last = 0;

  const show = () => leds.forEach((n, i) => n.setAttribute("opacity", light[i].toFixed(2)));
  const tick = (now: number) => {
    const fade = Math.min(0.05, (now - last) / 1000) / FADE_SECONDS;
    last = now;
    light.forEach((v, i) => {
      light[i] = i === held ? 1 : Math.max(0, v - fade);
    });
    const fading = light.some((v, i) => v > 0 && i !== held);
    // Once the last trail is gone and nobody is pointing, the heart comes back.
    if (!fading && held < 0) [...HEART].forEach((c, i) => (light[i] = c === "#" ? 1 : 0));
    show();
    raf = fading ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const hold = (x: number, y: number) => {
    cursor = [x, y];
    held = y * SIZE + x;
    light[held] = 1;
    wake();
  };

  return {
    point(clientX: number, clientY: number) {
      const a = leds[0].getBoundingClientRect();
      const b = leds[leds.length - 1].getBoundingClientRect();
      const pitch = (b.left - a.left) / (SIZE - 1);
      const gap = (pitch - a.width) / 2;
      const x = Math.floor((clientX - a.left + gap) / pitch);
      const y = Math.floor((clientY - a.top + gap) / pitch);
      if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return this.leave();
      if (y * SIZE + x !== held) hold(x, y);
    },
    step([dx, dy]: [number, number]) {
      const inside = (v: number) => Math.max(0, Math.min(SIZE - 1, v));
      hold(inside(cursor[0] + dx), inside(cursor[1] + dy));
    },
    leave() {
      if (held < 0) return;
      held = -1;
      wake();
    },
    destroy: () => cancelAnimationFrame(raf),
  };
}
