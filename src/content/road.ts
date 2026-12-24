import { mailto } from "./site";

/** What the green bar says as the robot reaches each stretch of the road. */
export type RoadStop = {
  /** Where the stretch starts, in road units. The scenery is drawn to match. */
  from: number;
  name: string;
  text: string;
  href?: string;
  link?: string;
};

export const roadStops: RoadStop[] = [
  { from: 0, name: "Start", text: "Use the arrow keys, hold the buttons, or tap the road." },
  {
    from: 880,
    name: "da Vinci 2.0",
    text: "Hold still. This old laser cutter draws whoever turns up.",
    href: "/work/da-vinci",
  },
  {
    from: 1640,
    name: "Omni robot",
    text: "Hop on. It slides in any direction without turning.",
    href: "/work/omni-robot",
  },
  { from: 2860, name: "Five-axis arm", text: "Keep driving and it lifts you over.", href: "/work/five-axis-arm" },
  {
    from: 3700,
    name: "Hardware wallet firmware",
    text: "Nothing opens until you check the screen and approve.",
    href: "/work/hardware-wallet",
  },
  {
    from: 4560,
    name: "Let It Smoke",
    text: "There's no resistor in this circuit. Flip the switch anyway.",
    href: "/work/let-it-smoke",
  },
  { from: 5460, name: "Swyft Mobility", text: "Last stretch is by e-bike.", href: "/work/swyft-mobility" },
  { from: 6780, name: "End of the road", text: "Tell me what you want built.", href: mailto, link: "Email me" },
];

/** Index of the stretches where the robot can do something. */
export const WALLET_STOP = 4;
export const LED_STOP = 5;
