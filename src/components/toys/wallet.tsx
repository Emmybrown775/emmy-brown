"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { Opening, toyButton, toyFrame } from "../project/opening";
import { WalletDevice } from "../shapes";

const SCREENS = {
  ask: ["Send 1", "robot?", ""],
  yes: ["Approved", "1 robot sent", ""],
  no: ["Rejected", "Robot stays", ""],
};

/** Hardware wallet: nothing leaves until you say so on the device. */
export function WalletToy({
  project,
  blob,
}: {
  project: Pick<Project, "opening" | "links">;
  /** The shape behind it, drawn on the server. */
  blob: React.ReactNode;
}) {
  const [answer, setAnswer] = useState<keyof typeof SCREENS>("ask");
  const said = SCREENS[answer].join(" ").trim();
  return (
    <Opening
      project={project}
      toy={
        <svg viewBox="0 0 520 380" className={toyFrame} aria-hidden="true">
          {blob}
          <g transform="translate(154 22) scale(1.45)" strokeLinejoin="round">
            <WalletDevice
              lines={SCREENS[answer]}
              answer={answer}
              onNo={() => setAnswer("no")}
              onYes={() => setAnswer("yes")}
            />
          </g>
        </svg>
      }
    >
      <p aria-live="polite" className="sr-only">
        The wallet says: {said}
      </p>
      <div className="mt-[22px] flex flex-wrap gap-[10px]">
        <button type="button" className={toyButton} onClick={() => setAnswer("yes")}>
          Approve
        </button>
        <button type="button" className={toyButton} onClick={() => setAnswer("no")}>
          Reject
        </button>
      </div>
    </Opening>
  );
}
