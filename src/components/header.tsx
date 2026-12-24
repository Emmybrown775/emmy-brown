import Link from "next/link";
import { mailto } from "@/content/site";
import { MARK } from "./shapes";

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-mint">
      <div className="gutter flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-[14px]">
        <Link
          href="/"
          aria-label="EmmyCodes home"
          className="flex min-h-[44px] items-center gap-[9px] text-[25px] max-[380px]:text-[22px] leading-none tracking-[-0.06em]"
        >
          <svg aria-hidden="true" width="36" height="36" viewBox="110 110 1200 1200" fill="var(--color-charcoal)">
            <path d={MARK} />
          </svg>
          <span>
            <b className="font-extrabold">Emmy</b>Codes
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-x-[26px] text-base font-semibold">
          <Link href="/#work" className="-mx-1 px-1 py-[11px] hover:text-green max-[560px]:hidden">
            Work
          </Link>
          <Link href="/#videos" className="-mx-1 px-1 py-[11px] hover:text-green max-[560px]:hidden">
            Videos
          </Link>
          <a
            href={mailto}
            className="rounded-full bg-charcoal px-5 max-[380px]:px-4 py-[11px] font-bold text-white hover:bg-green"
          >
            Work with me
          </a>
        </nav>
      </div>
    </header>
  );
}
