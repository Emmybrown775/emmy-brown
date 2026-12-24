import type { RoadState } from "./engine";
import { BODY, Circuit, HAPPY_EYES, SCREEN, SHADE, SmokePuffs, WalletDevice, Wheel } from "../shapes";

/** The circuit traces buried under the road. */
const TRACE = "M-200 585H8600";
const TRACE_LOW = (() => {
  let d = "M-200 622";
  let up = false;
  for (let x = -200; x < 8600;) {
    x += 300;
    d += `H${x}l24 ${up ? 24 : -24}`;
    x += 24;
    up = !up;
  }
  return d;
})();
const PADS = [1080, 1700, 3190, 4040, 4880, 5620, 7060];

/**
 * Everything along the road. Parts with a data-r name are moved by the engine;
 * React only redraws the wallet's screen and the LED.
 */
export function Scene({ open, led }: Pick<RoadState, "open" | "led">) {
  return (
    // Until the engine sets the viewBox, "slice" shows the same view it would.
    <svg
      data-r="svg"
      viewBox="0 0 3840 640"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
      className="absolute inset-0 block size-full"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <clipPath id="road-lit">
          <rect data-r="lit" x="0" y="540" width="300" height="100" />
        </clipPath>
      </defs>
      <g data-r="back" fill="var(--color-hills)">
        <ellipse cx="980" cy="560" rx="340" ry="190" />
        <ellipse cx="1500" cy="560" rx="300" ry="130" />
        <ellipse cx="2050" cy="560" rx="420" ry="230" />
        <ellipse cx="2640" cy="560" rx="300" ry="150" />
        <ellipse cx="3200" cy="560" rx="380" ry="210" />
        <ellipse cx="3820" cy="560" rx="300" ry="140" />
        <ellipse cx="4300" cy="560" rx="420" ry="200" />
      </g>

      <rect x="-200" y="540" width="8800" height="100" fill="var(--color-green)" />
      <path d="M-200 540H8600" stroke="var(--color-charcoal)" strokeWidth="5" />
      <g fill="none" stroke="#2A9450" strokeWidth="7">
        <path d={TRACE} />
        <path d={TRACE_LOW} strokeWidth="4" />
      </g>
      <g clipPath="url(#road-lit)" fill="none" stroke="var(--color-mint)" strokeWidth="7">
        <path d={TRACE} />
      </g>
      <g fill="var(--color-green)" stroke="var(--color-charcoal)" strokeWidth="5">
        {PADS.map((x) => (
          <circle key={x} cx={x} cy="585" r="11" />
        ))}
      </g>

      <g transform="translate(1200 0)" fill="none" stroke="var(--color-charcoal)" strokeWidth="4">
        <path d="M40 480L10 540M260 480L290 540" />
        <rect x="0" y="96" width="300" height="386" rx="10" fill="var(--color-white)" />
        <rect x="30" y="126" width="240" height="326" fill="var(--color-white)" stroke="none" />
        <path d="M15 116V462M285 116V462" stroke="#A9B8AD" strokeWidth="5" />
        <path
          data-r="sketch"
          stroke="var(--color-green)"
          strokeWidth="4"
          d="M117.5 221.0C110.0 204.8 100.1 199.9 92.7 198.6M93.3 198.6A6.8 6.8 0 1 0 79.7 198.6A6.8 6.8 0 1 0 93.3 198.6M81.5 349.9C70.4 258.2 93.9 208.6 149.7 208.6C206.8 208.6 222.9 258.2 211.7 349.9C208.0 357.4 200.6 356.1 199.3 347.4C195.6 314.0 174.5 295.4 146.0 295.4C117.5 295.4 96.4 314.0 92.7 347.4C91.4 356.1 84.0 357.4 81.5 349.9ZM132.4 227.2H184.4C203.0 227.2 211.7 239.6 213.0 255.7C213.6 270.6 205.5 278.0 193.1 278.0H137.3C122.4 278.0 116.2 269.3 116.2 254.4C116.2 238.3 120.0 227.2 132.4 227.2ZM157.2 243.3V263.1M186.9 243.3V263.1M194.4 352.4A48.4 48.4 0 1 0 97.6 352.4A48.4 48.4 0 1 0 194.4 352.4M179.5 352.4A33.5 33.5 0 1 0 112.5 352.4A33.5 33.5 0 1 0 179.5 352.4M131.1 349.9L160.9 338.8M131.1 361.1L160.9 349.9M131.1 372.2L160.9 361.1M211.7 309.0C221.6 310.2 229.1 300.3 231.6 289.2M240.9 280.5A8.7 8.7 0 1 0 223.5 280.5A8.7 8.7 0 1 0 240.9 280.5"
        />
        <g data-r="beam" transform="translate(0 218)">
          <rect
            x="6"
            y="-42"
            width="288"
            height="18"
            rx="3"
            fill="var(--color-bright)"
            stroke="var(--color-white)"
            strokeWidth="3"
          />
        </g>
        <g data-r="pen" transform="translate(100 218)" strokeWidth="3">
          <path d="M0 0L-5 -10V-54H5V-10Z" fill="var(--color-charcoal)" stroke="var(--color-white)" />
          <rect
            x="-19"
            y="-49"
            width="38"
            height="32"
            rx="5"
            fill="var(--color-white)"
            stroke="var(--color-charcoal)"
          />
          <circle cx="0" cy="-33" r="5" fill="var(--color-screen)" stroke="none" />
        </g>
      </g>

      <g fill="var(--color-white)" stroke="var(--color-charcoal)" strokeWidth="4">
        <path d="M1700 540L1838 470V540Z" />
        <path d="M2800 540L2662 470V540Z" />
      </g>
      <g data-r="omni" transform="translate(1950 0)" stroke="var(--color-charcoal)" strokeWidth="4">
        <rect x="-108" y="470" width="216" height="34" rx="5" fill="var(--color-green)" />
        <path d="M-60 487h70M30 487h20" fill="none" />
        <g transform="translate(-68 516)">
          <g data-r="ow1">
            <circle r="23" fill="var(--color-white)" />
            <path d="M-14 0H14M0 -14V14" fill="none" />
          </g>
        </g>
        <g transform="translate(68 516)">
          <g data-r="ow2">
            <circle r="23" fill="var(--color-white)" />
            <path d="M-14 0H14M0 -14V14" fill="none" />
          </g>
        </g>
      </g>

      <g stroke="var(--color-charcoal)" strokeWidth="4">
        <path d="M3296 540L3316 396H3384L3404 540Z" fill="var(--color-white)" />
        <path d="M3322 440h56M3318 470h64" fill="none" />
      </g>
      <g fill="none">
        <path data-r="arm" d="M3350 370L3230 280L3190 362" stroke="var(--color-charcoal)" strokeWidth="38" />
        <path data-r="arm2" d="M3350 370L3230 280L3190 362" stroke="var(--color-green)" strokeWidth="30" />
      </g>
      <circle cx="3350" cy="370" r="29" fill="var(--color-white)" stroke="var(--color-charcoal)" strokeWidth="4" />
      <circle cx="3350" cy="370" r="9" fill="var(--color-charcoal)" />
      <circle
        data-r="elbow"
        cx="3230"
        cy="280"
        r="17"
        fill="var(--color-white)"
        stroke="var(--color-charcoal)"
        strokeWidth="4"
      />
      <g data-r="claw" transform="translate(3190 340)" fill="none" stroke="var(--color-charcoal)" strokeWidth="8">
        <path d="M0 -18V-6M0 -6L-20 6V24M0 -6L20 6V24" />
      </g>

      <g stroke="var(--color-charcoal)" strokeWidth="4">
        <path d="M4190 490V540M4150 540H4230" fill="none" />
      </g>
      <g transform="translate(4110 270)">
        <WalletDevice
          answer={open ? "yes" : "ask"}
          lines={open ? ["Approved", "Gate open", "Go ahead"] : ["Open gate?", "For: robot", "Approve"]}
        />
      </g>
      <g data-r="door" stroke="var(--color-bright)" strokeWidth="9" fill="none">
        <path d="M4324 306V536M4352 306V536M4380 306V536M4312 322H4392M4312 520H4392" />
      </g>
      <g stroke="var(--color-charcoal)" strokeWidth="4" fill="var(--color-white)">
        <rect x="4294" y="90" width="18" height="450" />
        <rect x="4392" y="90" width="18" height="450" />
        <rect x="4286" y="70" width="132" height="24" rx="4" />
      </g>

      <g transform="translate(5030 0)">
        <path
          d="M20 446V540M340 446V540M0 430H360V448H0Z"
          fill="var(--color-white)"
          stroke="var(--color-charcoal)"
          strokeWidth="4"
        />
        <Circuit led={led}>
          <g data-r="smoke" opacity="0" fill="#9AA3A0" stroke="none">
            <SmokePuffs />
          </g>
        </Circuit>
      </g>

      <g data-r="bike" transform="translate(5750 0)" fill="none" stroke="var(--color-charcoal)" strokeWidth="8">
        <g transform="translate(-20 492)">
          <g data-r="bw1">
            <circle r="45" strokeWidth="7" />
            <path d="M-42 0H42M0 -42V42M-30 -30L30 30M30 -30L-30 30" strokeWidth="2.5" />
          </g>
        </g>
        <g transform="translate(196 492)">
          <g data-r="bw2">
            <circle r="45" strokeWidth="7" />
            <path d="M-42 0H42M0 -42V42M-30 -30L30 30M30 -30L-30 30" strokeWidth="2.5" />
          </g>
        </g>
        <path
          d="M-20 492L84 496L166 404L90 420L84 496M196 492L158 366H184M-20 492L-12 434"
          stroke="var(--color-bright)"
          strokeWidth="10"
        />
        <path d="M158 366L188 356" />
        <rect x="-76" y="414" width="152" height="20" rx="5" fill="var(--color-green)" strokeWidth="4" />
        <rect
          x="98"
          y="432"
          width="38"
          height="50"
          rx="6"
          fill="var(--color-white)"
          strokeWidth="4"
          transform="rotate(4 117 457)"
        />
      </g>

      <g transform="translate(6960 0)">
        <path d="M130 330V540M470 330V540" stroke="var(--color-charcoal)" strokeWidth="6" />
        <rect x="0" y="130" width="600" height="206" rx="16" fill="var(--color-charcoal)" />
        <text x="44" y="214" fontSize="58" fontWeight="700" letterSpacing="-2.5" fill="var(--color-white)">
          Your build goes
        </text>
        <text x="44" y="284" fontSize="58" fontWeight="700" letterSpacing="-2.5" fill="var(--color-screen)">
          here next.
        </text>
      </g>

      <g data-r="bot" transform="translate(300 540)">
        <g data-r="wheel" transform="translate(0 -46.4)">
          <g transform="scale(.58) translate(0 80)">
            <Wheel />
          </g>
        </g>
        <g data-r="body">
          <g transform="scale(.58)">
            <g data-r="ant">
              <path
                d="M-46 -292C-58 -318 -74 -326 -92 -328"
                fill="none"
                stroke="#76827D"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="-96" cy="-328" r="12" fill="var(--color-bright)" />
            </g>
            <path
              d="M-18 -302V-326H30V-302"
              fill="none"
              stroke="var(--color-bright)"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={BODY}
              fill="var(--color-white)"
              stroke="var(--color-charcoal)"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d={SHADE} fill="var(--color-path)" />
            <path d={SCREEN} fill="#0E1112" />
            <path
              d="M-22 -266H12"
              fill="none"
              stroke="#2F3A3A"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M-92 -196L-72 -186V-150L-98 -142Z" fill="var(--color-bright)" />
            <g data-r="eyes" fill="var(--color-screen)">
              <g data-r="e0">
                <g className="blink">
                  <rect x="8.5" y="-261" width="19" height="42" rx="8" />
                  <rect x="56.5" y="-261" width="19" height="42" rx="8" />
                </g>
              </g>
              <g data-r="e1" display="none" fill="none" stroke="var(--color-screen)" strokeWidth="10">
                <path d={HAPPY_EYES} />
              </g>
              <g data-r="e2" display="none">
                <circle cx="16" cy="-241" r="20" />
                <circle cx="68" cy="-241" r="20" />
                <circle cx="18" cy="-241" r="8" fill="#0E1112" />
                <circle cx="70" cy="-241" r="8" fill="#0E1112" />
              </g>
              <g data-r="e3" display="none">
                <rect x="4" y="-243" width="28" height="11" rx="5" />
                <rect x="52" y="-243" width="28" height="11" rx="5" />
              </g>
            </g>
            <g data-r="hand">
              <g className="wave">
                <path
                  d="M98 -150C122 -148 134 -164 138 -186"
                  fill="none"
                  stroke="#0E1112"
                  strokeWidth="17"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="139" cy="-196" r="16" fill="var(--color-bright)" />
              </g>
            </g>
            <circle cx="96" cy="-150" r="15" fill="var(--color-green)" />
          </g>
        </g>
      </g>
    </svg>
  );
}
