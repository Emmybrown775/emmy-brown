/** Outlines shared by every drawing of the robot and the logo. */
export const MARK =
  "M1189 349A600 600 0 0 0 172 972L316 925A443 443 0 0 1 891 306L459 478L463 621ZM231 1071A600 600 0 0 0 1248 448L1104 495A443 443 0 0 1 529 1114L961 942L957 799ZM957 539L463 714L463 881L957 706Z";
export const BODY =
  "M-104 -84C-122 -232 -84 -312 6 -312C98 -312 124 -232 106 -84C100 -72 88 -74 86 -88C80 -142 46 -172 0 -172C-46 -172 -80 -142 -86 -88C-88 -74 -100 -72 -104 -84Z";
export const SHADE =
  "M-104 -84C-122 -232 -84 -312 6 -312C-46 -296 -74 -238 -70 -128C-80 -116 -84 -102 -86 -88C-88 -74 -100 -72 -104 -84Z";
export const SCREEN =
  "M-22 -282H62C92 -282 106 -262 108 -236C109 -212 96 -200 76 -200H-14C-38 -200 -48 -214 -48 -238C-48 -264 -42 -282 -22 -282Z";
export const HAPPY_EYES = "M4 -230C8 -254 28 -254 32 -230M52 -230C56 -254 76 -254 80 -230";

/** The wheel, which is the logo. Its hub is at 0, -80. */
export function Wheel() {
  return (
    <>
      <circle cy="-80" r="80" fill="#454E50" />
      <circle cy="-80" r="69.6" fill="#0E1112" />
      <g transform="translate(0 -80) scale(0.0987) translate(-710 -710)" fill="var(--color-mint)">
        <path d={MARK} />
      </g>
    </>
  );
}

/** The robot, smiling. `footer` is the version drawn for the green footer. */
export function HappyRobot({ footer = false, wheelRef }: { footer?: boolean; wheelRef?: React.Ref<SVGGElement> }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M-46 -292C-58 -318 -74 -326 -92 -328" fill="none" stroke="#76827D" strokeWidth="7" />
      <circle cx="-96" cy="-328" r="12" fill={footer ? "var(--color-screen)" : "var(--color-bright)"} />
      <g ref={wheelRef}>
        <Wheel />
      </g>
      <path d="M-18 -302V-326H30V-302" fill="none" stroke="var(--color-bright)" strokeWidth="9" />
      {footer ? (
        <path d={BODY} fill="var(--color-mint)" />
      ) : (
        <path d={BODY} fill="var(--color-white)" stroke="var(--color-charcoal)" strokeWidth="7" />
      )}
      <path d={SHADE} fill={footer ? "#B7D6BE" : "var(--color-path)"} />
      <path d={SCREEN} fill="#0E1112" />
      <path d="M-92 -196L-72 -186V-150L-98 -142Z" fill="var(--color-bright)" />
      <path d={HAPPY_EYES} fill="none" stroke="var(--color-screen)" strokeWidth="10" />
      <path
        d="M98 -150C122 -148 134 -164 138 -186"
        fill="none"
        stroke={footer ? "var(--color-white)" : "#0E1112"}
        strokeWidth="17"
      />
      <circle cx="139" cy="-196" r="16" fill="var(--color-bright)" />
      <circle cx="96" cy="-150" r="15" fill="var(--color-green)" />
    </g>
  );
}

/** The wallet from the road. Its top left corner is at 0, 0 and it's 160 by 220. */
export function WalletDevice({
  lines,
  answer,
  onNo,
  onYes,
}: {
  lines: string[];
  answer: "ask" | "yes" | "no";
  onNo?: () => void;
  onYes?: () => void;
}) {
  return (
    <>
      <g stroke="var(--color-charcoal)" strokeWidth="4">
        <rect width="160" height="220" rx="20" fill="var(--color-white)" />
        <rect x="18" y="20" width="124" height="112" rx="6" fill="var(--color-hills)" />
        <circle
          cx="45"
          cy="176"
          r="17"
          onClick={onNo}
          className={onNo && "press"}
          fill={answer === "yes" ? "var(--color-white)" : "var(--color-charcoal)"}
        />
        <circle
          cx="115"
          cy="176"
          r="17"
          onClick={onYes}
          className={onYes && "press"}
          fill={{ ask: "var(--color-bright)", yes: "var(--color-charcoal)", no: "var(--color-white)" }[answer]}
        />
      </g>
      <g fill="var(--color-charcoal)" fontSize="18" fontWeight="600">
        <text x="30" y="52">
          {lines[0]}
        </text>
        <text x="30" y="80">
          {lines[1]}
        </text>
        <text x="30" y="114">
          {lines[2]}
        </text>
      </g>
    </>
  );
}

/** 0: switch open. 1: lit, for a moment. 2: burnt out. */
export type Led = 0 | 1 | 2;

/** The LED circuit from the road, without its smoke. */
export function Circuit({ led, children }: { led: Led; children?: React.ReactNode }) {
  return (
    <g stroke="var(--color-charcoal)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M70 372H40V330H250V270M150 372H172M222 372H300V270" stroke="var(--color-bright)" strokeWidth="6" />
      <rect x="70" y="350" width="80" height="44" rx="4" fill="var(--color-green)" />
      <path d="M84 372h14M122 372h14M129 365v14" />
      <circle cx="176" cy="372" r="6" fill="var(--color-charcoal)" />
      <circle cx="220" cy="372" r="6" fill="var(--color-charcoal)" />
      <path d={led ? "M176 372L220 372" : "M176 372L210 342"} strokeWidth="8" />
      <circle cx="275" cy="190" r="120" fill="var(--color-screen)" stroke="none" opacity={led === 1 ? 0.4 : 0} />
      <path
        d="M235 270V190a40 40 0 0 1 80 0V270Z"
        fill={["var(--color-hills)", "var(--color-screen)", "#9AA3A0"][led]}
      />
      <path d="M224 270h102" />
      <path d="M262 262v-44l-12 -14M288 262v-58" />
      {children}
    </g>
  );
}

export function SmokePuffs() {
  return (
    <>
      <circle cx="275" cy="140" r="18" />
      <circle cx="296" cy="112" r="24" />
      <circle cx="262" cy="86" r="29" />
    </>
  );
}
