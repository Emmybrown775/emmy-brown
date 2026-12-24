import type { Stop } from "@/content/projects";
import { StopArt } from "../art";
import { MediaFrame } from "./media";

export function StopView({ stop, side }: { stop: Stop; side: "left" | "right" }) {
  const { art, media, blob, says, line, link } = stop;
  const width = media ? "w-[min(620px,72%)]" : blob === "charcoal" ? "w-[min(520px,72%)]" : "w-[min(560px,72%)]";
  const cut = link ? line.lastIndexOf(link.text) : -1;
  return (
    <div
      data-stop={side}
      className={`relative z-[2] mb-[clamp(90px,11vw,170px)] ${width} ${side === "right" ? "ml-auto" : ""}`}
    >
      {media ? <MediaFrame media={media} /> : art && <StopArt name={art} blob={blob} says={says} />}
      <p className="relative mt-[-18px] rounded-[26px] bg-white px-[clamp(18px,2.4vw,34px)] py-[clamp(16px,2vw,28px)] font-heading text-[clamp(23px,2.9vw,42px)] leading-[1.06] font-bold tracking-[-0.045em] text-balance">
        {link && cut >= 0 ? (
          <>
            {line.slice(0, cut)}
            <a
              href={link.href}
              className="text-green underline decoration-[0.08em] underline-offset-[0.12em] hover:text-charcoal"
            >
              {link.text}
            </a>
            {line.slice(cut + link.text.length)}
          </>
        ) : (
          line
        )}
      </p>
    </div>
  );
}
