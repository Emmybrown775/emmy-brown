import { mailto, site, socials } from "@/content/site";
import { HappyRobot } from "./shapes";

export function Footer() {
  return (
    <footer className="on-dark bg-green text-white">
      <div className="gutter pt-24">
        <p className="max-w-[1300px] font-heading text-[clamp(40px,6.9vw,106px)] leading-none font-bold tracking-[-0.055em] text-balance">
          I can build you the robot, the firmware inside it and the app that talks to it.
        </p>
        <div className="flex flex-wrap items-end justify-between gap-10">
          <a
            href={mailto}
            className="mt-14 mb-16 rounded-full bg-mint px-[clamp(24px,3vw,44px)] py-[clamp(18px,2vw,28px)] font-heading text-[clamp(20px,2.6vw,36px)] font-bold tracking-[-0.04em] text-charcoal hover:bg-white"
          >
            {site.email}
          </a>
          <svg aria-hidden="true" viewBox="-160 -346 330 346" className="ml-auto block w-[clamp(180px,20vw,290px)]">
            <g transform="scale(-1 1)">
              <HappyRobot footer />
            </g>
          </svg>
        </div>
      </div>
      <div className="gutter flex flex-wrap items-center justify-between gap-x-8 gap-y-1 bg-charcoal py-[15px] text-[17px] font-semibold">
        <span>Port Harcourt, Nigeria</span>
        <span className="flex gap-7">
          {[
            ["TikTok", socials.tiktok],
            ["X", socials.x],
            ["GitHub", socials.github],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center underline hover:no-underline"
            >
              {name}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
