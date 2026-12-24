/**
 * Everything about the site that isn't a project: address, email, socials, videos.
 */

export const site = {
  /** The one place the site address is set. No slash at the end. */
  url: "https://emmycodes.xyz",
  name: "EmmyCodes",
  email: "emmycodes775@gmail.com",
  description:
    "I'm Emmy, an embedded systems engineer in Port Harcourt. Every stop on this road is something I've worked on.",
};

export const mailto = `mailto:${site.email}`;

export const socials = {
  tiktok: "https://www.tiktok.com/@emmy_codes775",
  x: "https://x.com/emmycodes775",
  github: "https://github.com/Emmybrown775",
};

export type Video = {
  /** Said by screen readers, e.g. "The arm drops a cup". */
  title: string;
  /** The TikTok it opens. */
  url: string;
  /** A tall 9:16 picture in public/, e.g. "/videos/arm.jpg". */
  poster: string;
};

/**
 * The phones above "I film the fails too". Three look best.
 * While this is empty, the live site hides the phones and development shows
 * three blank ones.
 *
 * Example:
 *   { title: "The arm drops a cup", url: "https://www.tiktok.com/@emmy_codes775/video/123", poster: "/videos/arm.jpg" },
 */
export const videos: Video[] = [
  {
    title: "The arm drops a cup",
    url: "https://vt.tiktok.com/ZSt1dSAAF/",
    poster: "/videos/IMG_7354.PNG",
  },
  {
    title: "Second video",
    url: "https://vt.tiktok.com/ZSt1dSg6u/",
    poster: "/videos/davinci.png",
  },
  {
    title: "Third video",
    url: "https://vt.tiktok.com/ZSt1dsMjA/",
    poster: "/videos/arm.png",
  },
];