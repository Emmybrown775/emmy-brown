import Image from "next/image";
import type { Media } from "@/content/projects";
import { YouTube } from "./youtube";

/** The rounded green frame, holding a picture, an MP4 or a YouTube video. */
export function MediaFrame({ media }: { media: Media }) {
  const { kind, src, alt, poster, fit = "cover" } = media;
  const fill = `absolute inset-0 size-full ${fit === "contain" ? "object-contain" : "object-cover"}`;
  return (
    <div className="on-dark relative grid aspect-[16/10] w-full place-items-center overflow-hidden rounded-[44px] bg-green text-[17px] font-semibold text-white">
      {!src ? (
        // Only seen in development: the live site hides the whole stop.
        <span className="px-6 text-center">{alt}</span>
      ) : kind === "image" ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 860px) 620px, 72vw" className={fill} />
      ) : kind === "video" ? (
        <video
          src={src}
          poster={poster}
          aria-label={alt}
          controls
          playsInline
          preload={poster ? "none" : "metadata"}
          className={fill}
        />
      ) : (
        <YouTube id={src} title={alt} poster={poster} />
      )}
    </div>
  );
}
