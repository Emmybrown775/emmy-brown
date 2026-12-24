"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";
import { Opening, toyButton, toyFrame, toyStatus } from "../project/opening";
import { Plotter } from "./plotter";

/** The robot he's already drawn when you arrive. */
const PORTRAIT =
  "M316.0 230.0C304.0 204.0 288.0 196.0 276.0 194.0M277.0 194.0A11.0 11.0 0 1 0 255.0 194.0A11.0 11.0 0 1 0 277.0 194.0M258.0 438.0C240.0 290.0 278.0 210.0 368.0 210.0C460.0 210.0 486.0 290.0 468.0 438.0C462.0 450.0 450.0 448.0 448.0 434.0C442.0 380.0 408.0 350.0 362.0 350.0C316.0 350.0 282.0 380.0 276.0 434.0C274.0 448.0 262.0 450.0 258.0 438.0ZM340.0 240.0H424.0C454.0 240.0 468.0 260.0 470.0 286.0C471.0 310.0 458.0 322.0 438.0 322.0H348.0C324.0 322.0 314.0 308.0 314.0 284.0C314.0 258.0 320.0 240.0 340.0 240.0ZM380.0 266.0V298.0M428.0 266.0V298.0M440.0 442.0A78.0 78.0 0 1 0 284.0 442.0A78.0 78.0 0 1 0 440.0 442.0M416.0 442.0A54.0 54.0 0 1 0 308.0 442.0A54.0 54.0 0 1 0 416.0 442.0M338.0 438.0L386.0 420.0M338.0 456.0L386.0 438.0M338.0 474.0L386.0 456.0M468.0 372.0C484.0 374.0 496.0 358.0 500.0 340.0M515.0 326.0A14.0 14.0 0 1 0 487.0 326.0A14.0 14.0 0 1 0 515.0 326.0M170 522H570";

/** da Vinci 2.0: draw on the whiteboard and the machine copies you. */
export function DrawingBoard({ project }: { project: Pick<Project, "opening" | "links"> }) {
  const board = useRef<SVGSVGElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const code = useRef<HTMLSpanElement>(null);
  const plotter = useRef<Plotter>(null);

  useEffect(() => {
    const p = new Plotter(board.current!, label.current!, code.current!);
    plotter.current = p;
    return () => p.destroy();
  }, []);

  return (
    <Opening
      project={project}
      toy={
        <svg
          ref={board}
          tabIndex={0}
          role="application"
          aria-label="Whiteboard. Drag to draw, or use the arrow keys, and the machine copies it."
          viewBox="0 0 740 690"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            plotter.current?.press(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => e.isPrimary && plotter.current?.move(e.clientX, e.clientY)}
          onPointerUp={() => plotter.current?.release()}
          onPointerCancel={() => plotter.current?.release()}
          onKeyDown={(e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            if (plotter.current?.key(e.key)) e.preventDefault();
          }}
          className={`${toyFrame} cursor-crosshair touch-none select-none`}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <rect x="34" y="14" width="672" height="672" rx="18" fill="#0E1112" />
          <rect x="80" y="60" width="580" height="580" fill="var(--color-white)" />
          <path d="M57 44V656M683 44V656" stroke="#5B6361" strokeWidth="8" />
          <path data-r="ghost" stroke="#9FD8AB" strokeWidth="5" d="" />
          <path data-r="ink" stroke="var(--color-charcoal)" strokeWidth="6" d={PORTRAIT} />
          <g data-r="beam" transform="translate(0 522)">
            <rect
              x="44"
              y="-62"
              width="652"
              height="30"
              rx="5"
              fill="var(--color-bright)"
              stroke="var(--color-charcoal)"
              strokeWidth="4"
            />
            <g fill="var(--color-mint)" stroke="var(--color-charcoal)" strokeWidth="4">
              <rect x="40" y="-70" width="34" height="46" rx="6" />
              <rect x="666" y="-70" width="34" height="46" rx="6" />
            </g>
          </g>
          <g data-r="car" transform="translate(570 522)">
            <g data-r="tool" transform="translate(0 -12)">
              <path
                d="M0 0L-8 -16V-84H8V-16Z"
                fill="var(--color-mint)"
                stroke="var(--color-charcoal)"
                strokeWidth="4"
              />
            </g>
            <rect
              x="-31"
              y="-74"
              width="62"
              height="52"
              rx="8"
              fill="var(--color-charcoal)"
              stroke="var(--color-mint)"
              strokeWidth="4"
            />
            <circle data-r="led" cx="0" cy="-48" r="8" fill="#5B6361" />
          </g>
        </svg>
      }
    >
      <button type="button" className={`${toyButton} mt-[22px]`} onClick={() => plotter.current?.clear()}>
        Clean the board
      </button>
      <div aria-hidden="true" className={`${toyStatus} min-h-[54px]`}>
        <span ref={label} className="block text-green">
          Pen up
        </span>
        <span ref={code} className="block">
          M5
        </span>
      </div>
    </Opening>
  );
}
