"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/content/projects";
import { Opening, toyButton, toyFrame, toyStatus } from "../project/opening";
import { Circuit, SmokePuffs, type Led } from "../shapes";

/** Let It Smoke: there's no resistor, so the LED lights up and burns out. */
export function CircuitToy({
  project,
  blob,
}: {
  project: Pick<Project, "opening" | "links">;
  /** The shape behind it, drawn on the server. */
  blob: React.ReactNode;
}) {
  const [led, setLed] = useState<Led>(0);

  useEffect(() => {
    if (led !== 1) return;
    const burn = setTimeout(() => setLed(2), 900);
    return () => clearTimeout(burn);
  }, [led]);

  return (
    <Opening
      project={project}
      toy={
        <svg
          viewBox="0 0 520 380"
          className={`${toyFrame} overflow-visible`}
          role="img"
          aria-label={["A circuit with a switch and an LED", "The LED is lit", "The LED has burnt out"][led]}
        >
          {blob}
          <g transform="translate(85 -70)">
            <Circuit led={led}>
              {led === 2 && (
                <g className="smoke" fill="#9AA3A0" stroke="none">
                  <SmokePuffs />
                </g>
              )}
            </Circuit>
          </g>
        </svg>
      }
    >
      <button
        type="button"
        className={`${toyButton} mt-[22px]`}
        aria-disabled={led === 1}
        onClick={() => setLed(led === 2 ? 0 : 1)}
      >
        {led === 2 ? "Swap the LED" : "Flip the switch"}
      </button>
      <p aria-live="polite" className={`${toyStatus} min-h-[54px] text-green`}>
        {led === 2 && "And that is why you add a resistor."}
      </p>
    </Opening>
  );
}
