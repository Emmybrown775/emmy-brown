import { readArt } from "@/lib/art";
import { artAlt, type ArtName } from "@/lib/art-names";
import type { Blob } from "@/content/projects";

const blobFill = {
  soft: "var(--color-soft)",
  charcoal: "var(--color-charcoal)",
  green: "var(--color-green)",
} satisfies Record<Blob, string>;

/** Where a 240 x 206 drawing sits in the 520 x 380 stop: x, y and scale. */
const DEFAULT_PLACE = [93, 48, 1.39];
/** Drawings the design puts somewhere else. */
const PLACE: Partial<Record<ArtName, number[]>> = {
  "part-nano": [115, 96, 1.15],
  "part-servo": [93, 68, 1.391],
  "part-cable": [48.6, -8, 1.786],
};

function Nested({ name, ...box }: { name: ArtName; x: number; y: number; width: number; height: number }) {
  const { viewBox, inner } = readArt(name);
  return <svg {...box} viewBox={viewBox} overflow="visible" dangerouslySetInnerHTML={{ __html: inner }} />;
}

/** A project's drawing on the home page. Its link already names it. */
export function HomeArt({ name, blob }: { name: ArtName; blob: Blob }) {
  return (
    <svg aria-hidden="true" viewBox="-26 -22 292 250" className="block w-full">
      <path
        d="M-10 90C0 6 80 -14 140 -10C220 -8 262 40 254 110C250 190 190 222 120 218C40 218 -20 180 -10 90Z"
        fill={blobFill[blob]}
      />
      <Nested name={name} x={24} y={20} width={192} height={164.8} />
    </svg>
  );
}

export function BlobShape({ blob }: { blob: Blob }) {
  return (
    <path
      d="M60 80C120 0 250 30 330 20C440 6 520 80 505 190C492 300 400 372 270 362C150 354 30 370 14 250C6 180 20 130 60 80Z"
      fill={blobFill[blob]}
    />
  );
}

/** A drawing on its blob, as a stop on a project page. */
export function StopArt({ name, blob = "soft", says }: { name: ArtName; blob?: Blob; says?: string }) {
  const [x, y, s] = PLACE[name] ?? DEFAULT_PLACE;
  const alt = says ? `${artAlt[name]}, saying “${says}”` : artAlt[name];
  return (
    <svg role="img" aria-label={alt} viewBox="0 0 520 380" className="block w-full">
      <BlobShape blob={blob} />
      {name.startsWith("robot-") ? (
        <Nested name={name} x={118} y={26} width={283} height={330} />
      ) : (
        <Nested name={name} x={x} y={y} width={240 * s} height={206 * s} />
      )}
      {says && (
        <g transform="translate(113 -12.5) scale(1.15)">
          <path
            d="M36 14H196C212 14 222 24 222 40V66C222 82 212 92 196 92H120L88 120V92H36C20 92 10 82 10 66V40C10 24 20 14 36 14Z"
            fill="#0E1112"
          />
          <text x="116" y="65" textAnchor="middle" fontSize="34" fontWeight="700" fill="var(--color-screen)">
            {says}
          </text>
        </g>
      )}
    </svg>
  );
}
