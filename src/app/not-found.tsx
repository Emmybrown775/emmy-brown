import type { Metadata } from "next";
import Link from "next/link";
import { readArt } from "@/lib/art";

export const metadata: Metadata = { title: "The path runs out here | EmmyCodes" };

export default function NotFound() {
  const robot = readArt("robot-unimpressed");
  return (
    <main className="gutter flex min-h-[calc(100svh-72px)] flex-col pt-[clamp(28px,4vw,56px)] pb-16">
      <h1 className="max-w-[9em] font-heading text-[clamp(52px,11vw,168px)] leading-[.86] font-bold tracking-[-0.07em]">
        The path runs <span className="whitespace-nowrap text-green">out here</span>
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[52px] self-start rounded-full bg-charcoal px-7 py-4 text-lg leading-tight font-bold text-white hover:bg-green"
      >
        Back to the start
      </Link>
      <div className="relative mt-auto h-[clamp(200px,30vw,380px)]">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          strokeLinecap="round"
        >
          <line x1="-100%" x2="62%" y1="92%" y2="92%" stroke="var(--color-path)" strokeWidth="30" />
          <line
            x1="-100%"
            x2="62%"
            y1="92%"
            y2="92%"
            stroke="var(--color-green)"
            strokeWidth="4"
            strokeDasharray="2 14"
          />
        </svg>
        <svg
          role="img"
          aria-label="The robot, unimpressed, at the end of the path"
          viewBox={robot.viewBox}
          className="absolute bottom-[8%] left-[60%] h-[90%] -translate-x-1/2"
          dangerouslySetInnerHTML={{ __html: robot.inner }}
        />
      </div>
    </main>
  );
}
