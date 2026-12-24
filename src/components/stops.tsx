import Link from "next/link";
import { projects } from "@/content/projects";
import { HomeArt } from "./art";

/** The place in the grid when every other row runs right to left. */
const snake = (i: number, across: number) => {
  const row = Math.floor(i / across);
  const col = i % across;
  return row * across + (row % 2 ? across - 1 - col : col);
};

/**
 * The winding path, in percentages of the grid. `down` is how far down a row
 * the drawings are centred, `reach` how far off screen the ends run and `turn`
 * where the bends begin.
 */
function windingPath(rows: number, down: number, reach: number, turn: number) {
  const y = (row: number) => ((row + down) / rows) * 100;
  let d = `M${-reach} ${y(0)}`;
  for (let row = 0; row < rows; row++) {
    const right = row % 2 === 0;
    if (row === rows - 1) return `${d}H${right ? 100 + reach : -reach}`;
    const x = right ? turn : 100 - turn;
    const bend = right ? 112 : -12;
    d += `H${x}C${bend} ${y(row)} ${bend} ${y(row + 1)} ${x} ${y(row + 1)}`;
  }
  return d;
}

function Path({ d, className }: { d: string; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`${className} absolute inset-0 size-full overflow-visible`}
      fill="none"
      strokeLinecap="round"
    >
      <path d={d} stroke="var(--color-path)" strokeWidth="30" vectorEffect="non-scaling-stroke" />
      <path
        d={d}
        stroke="var(--color-green)"
        strokeWidth="4"
        strokeDasharray="2 14"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Stops() {
  const n = projects.length;
  return (
    <section id="work" className="mx-auto max-w-[calc(1340px+2*clamp(20px,4vw,56px))] gutter pt-[104px] pb-10">
      <h2 className="mb-[clamp(40px,5vw,80px)] font-heading text-[clamp(50px,9.4vw,142px)] leading-[.88] font-bold tracking-[-0.07em]">
        All the <span className="text-green">stops</span>
      </h2>
      <div className="relative">
        <Path className="path-wide" d={windingPath(Math.ceil(n / 4), 0.42, 60, 88)} />
        <Path className="path-slim" d={windingPath(Math.ceil(n / 2), 0.44, 20, 74)} />
        <ol className="map">
          {projects.map((p, i) => (
            <li key={p.slug} style={{ "--wide": snake(i, 4), "--slim": snake(i, 2) } as React.CSSProperties}>
              <Link
                href={`/work/${p.slug}`}
                prefetch={false}
                className="stop-link flex flex-col items-center text-center"
              >
                <HomeArt name={p.art} blob={p.blob} />
                <span className="relative mt-[-14px] block rounded-[18px] bg-white px-[18px] pt-3 pb-[14px]">
                  <span className="block font-heading text-[clamp(19px,1.9vw,27px)] leading-[1.1] font-bold tracking-[-0.04em]">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[15px] leading-[1.35]">{p.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
