import Image from "next/image";
import { socials, videos, type Video } from "@/content/site";

/** Blank phones in development, so there's something to aim for. None on the live site. */
const blanks: Partial<Video>[] = process.env.NODE_ENV === "production" ? [] : [{}, {}, {}];
const frame =
  "relative grid aspect-[9/16] w-full place-items-center overflow-hidden rounded-[26px] bg-soft font-semibold";

export function Videos() {
  const phones = videos.length ? videos : blanks;
  return (
    <section id="videos" className="relative overflow-hidden">
      <div className="gutter pt-[130px] pb-[110px] text-center">
        {phones.length > 0 && (
          <div className="mb-[84px] flex justify-center gap-[clamp(12px,3vw,44px)]">
            {phones.map((v, i) => {
              // The middle one stands straight and the others lean away from it.
              const off = i - (phones.length - 1) / 2;
              return (
                <div
                  key={v.url ?? i}
                  className="flex-[0_0_clamp(172px,19.5vw,280px)] rounded-[34px] bg-[#0E1112] p-[9px]"
                  style={{ transform: `translateY(${Math.abs(off) * 30}px) rotate(${off * 5}deg)` }}
                >
                  {v.url && v.poster ? (
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Watch on TikTok: ${v.title}`}
                      className={frame}
                    >
                      <Image
                        src={v.poster}
                        alt=""
                        fill
                        sizes="(min-width: 1440px) 262px, (min-width: 900px) 19vw, 154px"
                        className="object-cover"
                      />
                    </a>
                  ) : (
                    <div className={frame}>Clip {i + 1}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        <h2 className="mb-[26px] font-heading text-[clamp(48px,9.4vw,142px)] leading-[.9] font-bold tracking-[-0.07em]">
          I film the fails too
        </h2>
        <a
          href={socials.tiktok}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full bg-charcoal px-7 py-4 text-lg font-bold text-white hover:bg-green"
        >
          Watch on TikTok
        </a>
      </div>
    </section>
  );
}
