"use client";

import { useState } from "react";
import Image from "next/image";

/** Loads nothing from YouTube until it's pressed. */
export function YouTube({ id, title, poster }: { id: string; title: string; poster?: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className="absolute inset-0 size-full border-0"
      />
    );
  }
  return (
    <button
      type="button"
      aria-label={`Play: ${title}`}
      onClick={() => setPlaying(true)}
      className="inset-focus absolute inset-0 grid place-items-center rounded-[44px]"
    >
      {poster && <Image src={poster} alt="" fill sizes="(min-width: 860px) 620px, 72vw" className="object-cover" />}
      <svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84" className="relative">
        <circle cx="42" cy="42" r="42" fill="var(--color-charcoal)" />
        <path d="M33 25L60 42L33 59Z" fill="var(--color-white)" />
      </svg>
    </button>
  );
}
