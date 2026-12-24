import type { ArtName } from "@/lib/art-names";
import { mailto } from "./site";

/**
 * The projects, in the order the path visits them.
 *
 * To add a stop to a project, add an entry to its `stops`. It needs a `line`,
 * and either a drawing (`art` plus a `blob` colour) or a `media` item.
 *
 * Two things are hidden on the live site, and shown when you run `npm run dev`:
 *   - a stop whose line still has [square brackets] in it
 *   - a media stop with no `src` yet
 */

/**
 * The colour behind a drawing. Use "soft" for the robot and for dark or green
 * drawings, "charcoal" for white ones, and "green" for a change when the
 * drawing is black and white.
 */
export type Blob = "soft" | "charcoal" | "green";

export type Media = {
  /** image: a file in public/. video: an MP4 in public/. youtube: the video's id. */
  kind: "image" | "video" | "youtube";
  /** "/media/omni.mp4", or for YouTube the part after "v=". Leave out until you have it. */
  src?: string;
  /** What it shows, for people who can't see it. */
  alt: string;
  /** Optional still picture shown before a video plays, in public/. */
  poster?: string;
  /** "contain" shows all of a tall picture. "cover", the default, fills the frame. */
  fit?: "cover" | "contain";
};

export type Stop = {
  /** One line. It's the only text a stop gets. */
  line: string;
  art?: ArtName;
  blob?: Blob;
  media?: Media;
  /** Turns these words from the end of the line into a link. */
  link?: { text: string; href: string };
  /** Puts a speech bubble over the drawing. Made for `part-nano`. */
  says?: string;
};

export type Project = {
  /** The address: /work/<slug> */
  slug: string;
  title: string;
  /** Under the drawing on the home page. */
  tagline: string;
  /** The big drawing, and the blob behind it on the home page. */
  art: ArtName;
  blob: Blob;
  /** The line beside the toy at the top of the project page. */
  opening: string;
  /** What you can play with up there. Leave out to show the drawing. */
  toy?: "board" | "arcade" | "wallet" | "circuit";
  /** Links under the opening line. */
  links?: { text: string; href: string }[];
  stops: Stop[];
};

export const projects: Project[] = [
  {
    slug: "da-vinci",
    title: "da Vinci 2.0",
    tagline: "An old laser cutter that draws with a pen.",
    art: "da-vinci",
    blob: "soft",
    opening: "I took an old laser cutter and gave it a pen. Draw on it.",
    toy: "board",
    stops: [
      {
        art: "part-nano",
        blob: "soft",
        says: "Fire!",
        line: "The board still shouts “fire” at a laser that isn’t there.",
      },
      {
        art: "part-servo",
        blob: "charcoal",
        line: "An Arduino Nano hears it and drops the pen instead.",
      },
      {
        media: { kind: "video", alt: "Video of it drawing" },
        line: "It fills a whole whiteboard, 670 mm each way.",
      },
      {
        art: "part-cable",
        blob: "soft",
        line: "The pen kept lifting late. I blamed my code. It was this cable.",
      },
    ],
  },
  {
    slug: "omni-robot",
    title: "Omni robot",
    tagline: "Slides in any direction without turning.",
    art: "omni-robot",
    blob: "charcoal",
    opening: "Four wheels that slide as well as roll. It goes any way it likes without turning.",
    stops: [
      {
        art: "part-wheel",
        blob: "soft",
        line: "Mix the wheel speeds and it moves sideways.",
      },
      {
        art: "part-esp32",
        blob: "green",
        line: "An ESP32 gives the orders. Two Arduino Nanos run the wheels.",
      },
      {
        media: { kind: "video", alt: "Video of it sliding" },
        line: "Watch it go sideways.",
      },
      {
        art: "part-laptop",
        blob: "soft",
        line: "I steer it over WiFi from a Python app.",
      },
      {
        art: "robot-unimpressed",
        blob: "soft",
        line: "It used to drift. Tiny errors added up, so now it measures from where it should be, not where it stopped.",
      },
    ],
  },
  {
    slug: "five-axis-arm",
    title: "Five-axis arm",
    tagline: "One stripped shoulder gear so far.",
    art: "five-axis-arm",
    blob: "soft",
    opening: "He's the one who picks up the robot. Five joints, and he knows where each one is.",
    stops: [
      {
        art: "part-servo",
        blob: "charcoal",
        line: "A servo moves each joint. An encoder checks it got there.",
      },
      {
        media: { kind: "video", alt: "Video of the arm moving" },
        line: "All five at once.",
      },
      {
        art: "part-broken-gear",
        blob: "soft",
        line: "The shoulder carried the whole arm, and its metal teeth gave up.",
      },
      {
        art: "part-gears",
        blob: "soft",
        line: "The fix is a 2:1 reduction. The motor supplies half the torque.",
      },
    ],
  },
  {
    slug: "finger-arcade",
    title: "Finger arcade",
    tagline: "LED games you play by pointing.",
    art: "finger-arcade",
    blob: "green",
    opening: "No controller. Point at it.",
    toy: "arcade",
    stops: [
      {
        art: "part-hand",
        blob: "charcoal",
        line: "A camera follows your fingertip, and the game follows that.",
      },
      {
        media: { kind: "video", alt: "Video of someone playing" },
        line: "Dodge, play pong, or paint in the air.",
      },
      {
        art: "part-stopwatch",
        blob: "green",
        line: "Built in 24 hours for a showcase.",
      },
      {
        art: "part-power",
        blob: "soft",
        line: "The lights flickered random colours until they got their own power supply.",
      },
    ],
  },
  {
    // My job. Keep it to "firmware for a hardware wallet": no company, product
    // or coin names, no code and no screenshots.
    slug: "hardware-wallet",
    title: "Hardware wallet",
    tagline: "Firmware that shows you what you’re signing.",
    art: "hardware-wallet",
    blob: "green",
    opening: "It keeps crypto keys off your computer. I write the firmware.",
    toy: "wallet",
    stops: [
      {
        art: "hardware-wallet",
        blob: "charcoal",
        line: "You read what you're signing on its own screen, where your laptop can't lie to you.",
      },
      {
        art: "part-chip",
        blob: "soft",
        line: "All of it has to fit on one small STM32 chip.",
      },
      {
        art: "robot-neutral",
        blob: "soft",
        line: "Need firmware for your own device? Email me.",
        link: { text: "Email me", href: mailto },
      },
    ],
  },
  {
    slug: "let-it-smoke",
    title: "Let It Smoke",
    tagline: "A game that lets you burn things. In the works.",
    art: "let-it-smoke",
    blob: "soft",
    opening: "A game that teaches electronics by letting you burn things. Flip the switch.",
    toy: "circuit",
    stops: [
      {
        art: "part-resistor",
        blob: "charcoal",
        line: "Forget the resistor and you'll find out what it was for.",
      },
      {
        media: { kind: "video", alt: "Screen recording of the 3D workbench" },
        line: "Build real circuits on a 3D workbench.",
      },
      {
        art: "part-burnt-led",
        blob: "soft",
        line: "Burnt parts stay burnt.",
      },
      {
        art: "robot-happy",
        blob: "soft",
        line: "[Say when it's out, or where to follow along]",
      },
    ],
  },
  {
    slug: "swyft-mobility",
    title: "Swyft Mobility",
    tagline: "App and backend for e-bike deliveries.",
    art: "swyft-mobility",
    blob: "charcoal",
    opening: "Electric bicycle deliveries in Port Harcourt.",
    stops: [
      {
        art: "part-phone-map",
        blob: "soft",
        line: "I work on the app, in React Native.",
      },
      {
        art: "part-laptop",
        blob: "soft",
        line: "And on the backend behind it, in Flask.",
      },
      {
        media: { kind: "image", alt: "Screenshots of the app" },
        line: "What it looks like.",
      },
      {
        art: "robot-wide",
        blob: "soft",
        line: "[Add one real story about what was hard]",
      },
    ],
  },
  {
    slug: "step-to-sign",
    title: "Step-to-Sign",
    tagline: "A crypto wallet in a shoe. You sign with your foot.",
    art: "step-to-sign",
    blob: "soft",
    opening: "A crypto wallet in a shoe. You approve a payment by moving your foot.",
    links: [
      {
        text: "See the demo",
        href: "https://x.com/EmmyCodes775/status/1962200410493534653",
      },
      {
        text: "Read the code",
        href: "https://github.com/Emmybrown775/step-to-sign-app",
      },
    ],
    stops: [
      {
        art: "part-esp32",
        blob: "green",
        line: "An ESP32 in the shoe signs the payment offline.",
      },
      {
        art: "part-phone-map",
        blob: "soft",
        line: "A phone app sends it over Bluetooth and passes the signed one on.",
      },
      {
        art: "part-key",
        blob: "soft",
        line: "The key never leaves the shoe.",
      },
      {
        media: {
          kind: "image",
          src: "/images/step.jpeg",
          alt: "Screenshot of the Step-to-Sign phone app",
          fit: "contain",
        },
        line: "The app that goes with it.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The last project leads back to the first. */
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

/** Is this stop still waiting for words or a file? */
export const isUnfinished = (stop: Stop) => /\[[^\]]+\]/.test(stop.line) || (!!stop.media && !stop.media.src);

/** The stops to show: all of them in development, only finished ones live. */
export const visibleStops = (project: Project) =>
  process.env.NODE_ENV === "production" ? project.stops.filter((s) => !isUnfinished(s)) : project.stops;

/** Splits off the last word, which is green in titles. Step-to-Sign counts as three words. */
export const titleParts = (title: string) => {
  const cut = Math.max(title.lastIndexOf(" "), title.lastIndexOf("-")) + 1;
  return [title.slice(0, cut), title.slice(cut)];
};
