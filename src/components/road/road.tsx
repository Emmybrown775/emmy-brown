"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LED_STOP, WALLET_STOP, roadStops } from "@/content/road";
import { RoadEngine, type RoadState } from "./engine";
import { Scene } from "./scene";

/** The road and its controls. `children` is the headline, which scrolls away with the camera. */
export function Road({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const engine = useRef<RoadEngine>(null);
  const keyHeld = useRef(false);
  const [{ stop, open, led }, setState] = useState<RoadState>({ stop: 0, open: false, led: 0 });

  useEffect(() => {
    const road = new RoadEngine(stage.current!, setState);
    engine.current = road;
    return () => road.destroy();
  }, []);

  const here = roadStops[stop];
  const action =
    stop === WALLET_STOP && !open ? "Approve" : stop === LED_STOP ? ["Flip the switch", "", "Swap the LED"][led] : "";
  const text =
    stop === LED_STOP && led === 2
      ? "And that is why you add a resistor."
      : stop === WALLET_STOP && open
        ? "Approved. Off you go."
        : here.text;

  const keyDown = (e: React.KeyboardEvent) => {
    // Leave browser shortcuts such as Alt + Left alone.
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      keyHeld.current = true;
      engine.current?.drive(e.key === "ArrowRight" ? 1 : -1);
    } else if ((e.key === "Enter" || e.key === " ") && !e.repeat && engine.current?.act()) {
      e.preventDefault();
    }
  };

  const pill =
    "inline-flex min-h-[52px] items-center rounded-full bg-mint px-6 text-base font-bold text-charcoal hover:bg-white";

  return (
    <section aria-label="Drive the robot">
      <div
        ref={stage}
        tabIndex={0}
        role="group"
        aria-label="Robot road. Use the left and right arrow keys to drive, and Enter to press what's in front of you."
        onKeyDown={keyDown}
        onKeyUp={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          keyHeld.current = false;
          engine.current?.halt();
        }}
        onBlur={() => {
          // Pressing a drive button takes focus from the road. That mustn't cancel the press.
          if (keyHeld.current) engine.current?.halt();
          keyHeld.current = false;
        }}
        onClick={(e) => engine.current?.goTo(e.clientX)}
        className="inset-focus relative h-[clamp(440px,calc(44vw+270px),640px)] cursor-pointer overflow-hidden select-none"
      >
        <Scene open={open} led={led} />
        <div
          data-hero
          className="pointer-events-none absolute top-[clamp(24px,3.6vw,52px)] left-[clamp(20px,4vw,56px)] max-w-[min(720px,88vw)]"
        >
          {children}
        </div>
      </div>

      <div className="on-dark bg-green text-white">
        <div className="gutter flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-[18px]">
          <div aria-live="polite" className="min-h-[calc(92px-2.6vw)] min-w-0 flex-[1_1_340px] leading-normal">
            <div className="font-heading text-[23px] leading-[normal] font-bold tracking-[-0.03em]">{here.name}</div>
            <div>{text}</div>
          </div>
          <div className="flex flex-[1_1_340px] flex-row-reverse flex-wrap items-center gap-[10px]">
            <div className="flex gap-[10px]">
              <HoldButton label="Drive left" dir={-1} engine={engine} arrow="M20 12H4M11 5l-7 7 7 7" />
              <HoldButton label="Drive right" dir={1} engine={engine} arrow="M4 12h16M13 5l7 7 -7 7" />
            </div>
            {action && (
              <button
                type="button"
                className={pill}
                onClick={() => {
                  engine.current?.act();
                  // This button is about to go, so hand focus back to the road.
                  stage.current?.focus({ preventScroll: true });
                }}
              >
                {action}
              </button>
            )}
            {here.href?.startsWith("/") ? (
              <Link className={pill} href={here.href} prefetch={false}>
                See how it works
              </Link>
            ) : (
              here.href && (
                <a className={pill} href={here.href}>
                  {here.link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function HoldButton({
  label,
  dir,
  arrow,
  engine,
}: {
  label: string;
  dir: number;
  arrow: string;
  engine: React.RefObject<RoadEngine | null>;
}) {
  const halt = () => engine.current?.halt();
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        // Keep driving if the button shifts under the pointer as the words change.
        e.currentTarget.setPointerCapture(e.pointerId);
        engine.current?.drive(dir);
      }}
      onPointerUp={halt}
      onPointerLeave={halt}
      onPointerCancel={halt}
      onContextMenu={(e) => e.preventDefault()}
      // detail is 0 when the click came from a keyboard or screen reader
      onClick={(e) => e.detail === 0 && engine.current?.nudge(dir)}
      className="grid h-[52px] w-16 touch-none place-items-center rounded-[14px] bg-charcoal text-white select-none hover:bg-screen hover:text-charcoal"
    >
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={arrow} />
      </svg>
    </button>
  );
}
