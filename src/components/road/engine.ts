import { LED_STOP, WALLET_STOP, roadStops } from "@/content/road";
import type { Led } from "../shapes";

/** What React needs to know: the words and buttons, and the scenery they change. */
export type RoadState = { stop: number; open: boolean; led: Led };

const GROUND = 540;
const START = 90;
const END = 7180;
const WORLD = 7640;
const TOP_SPEED = 470;
const WHEEL = 46.4;
const DEG = 57.3;

/** The arm stands at 3350. It picks the robot up on one side and sets him down on the other. */
const PICK_LEFT = 3190;
const PICK_RIGHT = 3510;
const GATE = 4040;
const OMNI = [1950, 2550];
const BIKE = [5750, 6700];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Where the elbow goes, given the shoulder, the hand and two arm lengths. */
const joint = (ax: number, ay: number, bx: number, by: number, l1: number, l2: number, side: number) => {
  const dx = bx - ax;
  const dy = by - ay;
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1, l1 + l2 - 0.01);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const k = Math.hypot(dx, dy) || 1;
  return [ax + (a * dx) / k - (side * h * dy) / k, ay + (a * dy) / k + (side * h * dx) / k];
};
const between = (x: number, a: number, b: number) => x > a && x < b;

/**
 * Drives the road. Everything that moves carries a data-r name, and one
 * animation frame loop writes to those elements directly. The loop stops when
 * nothing is moving or the road is off screen.
 */
export class RoadEngine {
  private el: Record<string, SVGElement> = {};
  private hero: HTMLElement | null;
  private sketch: SVGPathElement;
  private sketchLength: number;
  private calm = matchMedia("(prefers-reduced-motion: reduce)");
  private resize: ResizeObserver;
  private sight: IntersectionObserver;
  private onScreen = true;

  private state: RoadState = { stop: 0, open: false, led: 0 };
  private raf = 0;
  private last = 0;

  private x = 300;
  private v = 0;
  /** -1, 0 or 1 while a key or button is held */
  private dir = 0;
  /** where a tap sent him */
  private goal: number | null = null;
  private cam = 0;
  private camGap = 0;
  private roll = 0;
  private lean = 0;
  private side = 1;
  private look = 1;
  private lift: { dir: 1 | -1; t: number } | null = null;
  private phi = 0;
  /** how much of the portrait is drawn, 0 to 1 */
  private draw = 0;
  private drawn = -1;
  private doorY = 0;
  private smoke = -1;
  private burnAt = 0;

  constructor(
    private stage: HTMLElement,
    private onChange: (s: RoadState) => void,
  ) {
    stage.querySelectorAll<SVGElement>("[data-r]").forEach((n) => {
      this.el[n.dataset.r!] = n;
    });
    this.hero = stage.querySelector("[data-hero]");
    this.sketch = this.el.sketch as SVGPathElement;
    this.sketchLength = this.sketch.getTotalLength();
    this.set("sketch", "stroke-dasharray", this.sketchLength);

    this.resize = new ResizeObserver(() => this.paint(1));
    this.resize.observe(stage);
    this.sight = new IntersectionObserver(([entry]) => {
      this.onScreen = entry.isIntersecting;
      if (this.onScreen) this.wake();
      else this.dir = 0;
    });
    this.sight.observe(stage);
    this.paint(1);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.resize.disconnect();
    this.sight.disconnect();
  }

  drive(dir: number) {
    this.goal = null;
    this.dir = dir;
    this.wake();
  }

  halt() {
    this.dir = 0;
  }

  /** One press of a drive button from the keyboard. */
  nudge(dir: number) {
    this.goal = clamp(this.x + dir * 220, START, END);
    this.wake();
  }

  /** Drive to a point on the screen. */
  goTo(clientX: number) {
    const b = this.stage.getBoundingClientRect();
    this.goal = clamp(this.cam + ((clientX - b.left) * 640) / b.height, START, END);
    this.wake();
  }

  /** Approve, flip the switch or swap the LED. False when there's nothing to do here. */
  act() {
    const { stop, open, led } = this.state;
    if (stop === WALLET_STOP && !open) {
      this.update({ open: true });
    } else if (stop === LED_STOP && led === 0) {
      this.update({ led: 1 });
      this.burnAt = performance.now() + 900;
    } else if (stop === LED_STOP && led === 2) {
      this.update({ led: 0 });
      this.smoke = -1;
    } else {
      return false;
    }
    this.wake();
    return true;
  }

  private update(change: Partial<RoadState>) {
    this.state = { ...this.state, ...change };
    this.onChange(this.state);
  }

  private wake() {
    if (this.raf || !this.onScreen) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    if (!this.onScreen) {
      this.raf = 0;
      return;
    }
    const dt = clamp((now - this.last) / 1000, 0.001, 0.033);
    this.last = now;
    const calm = this.calm.matches;
    const x0 = this.x;

    if (this.lift) {
      const { dir } = this.lift;
      this.lift.t = calm ? 1 : Math.min(1, this.lift.t + dt / 1.9);
      const s = dir > 0 ? this.lift.t : 1 - this.lift.t;
      this.phi = Math.PI * s * s * (3 - 2 * s);
      if (this.lift.t >= 1) {
        this.x = dir > 0 ? PICK_RIGHT + 2 : PICK_LEFT - 2;
        this.v = 0;
        this.lift = null;
        // A tap on the arm itself would send him straight back, forever.
        if (this.goal !== null && between(this.goal, PICK_LEFT - 3, PICK_RIGHT + 3)) this.goal = null;
      }
    } else {
      this.roam(dt);
    }

    const { x } = this;
    const { open, led } = this.state;
    const riding = between(x, OMNI[0], OMNI[1]) || between(x, BIKE[0], BIKE[1]);
    if (!this.lift && !riding) this.roll += ((x - x0) / WHEEL) * DEG;
    const posing = between(x, 900, 1640);
    if (posing) this.draw = calm ? 1 : Math.min(1, this.draw + dt / 4.5);
    if (open) this.doorY += (-225 - this.doorY) * (calm ? 1 : Math.min(1, dt * 5));
    if (led === 1 && now > this.burnAt) {
      this.update({ led: 2 });
      this.smoke = 0;
    }
    if (this.smoke >= 0) this.smoke = Math.min(1, this.smoke + dt / 2.6);
    this.lean += (clamp(this.v / TOP_SPEED, -1, 1) * 9 - this.lean) * Math.min(1, dt * 7);
    if (Math.abs(this.v) > 25 && !this.lift) this.side = this.v > 0 ? 1 : -1;
    this.look = calm ? this.side : this.look + clamp(this.side - this.look, -dt * 9, dt * 9);

    this.paint(calm ? 1 : Math.min(1, dt * 5));

    const stop = roadStops.findLastIndex((s) => x >= s.from);
    if (stop !== this.state.stop) this.update({ stop });

    const busy =
      this.dir !== 0 ||
      this.goal !== null ||
      this.lift !== null ||
      Math.abs(this.v) > 1 ||
      this.camGap > 0.5 ||
      Math.abs(this.lean) > 0.1 ||
      this.look !== this.side ||
      (posing && this.draw < 1) ||
      (this.state.open && this.doorY > -224) ||
      this.state.led === 1 ||
      (this.smoke >= 0 && this.smoke < 1);
    this.raf = busy ? requestAnimationFrame(this.tick) : 0;
  };

  /** Driving on his own wheel, up to whatever is in the way. */
  private roam(dt: number) {
    let want = this.dir;
    if (this.goal !== null) {
      const gap = this.goal - this.x;
      if (Math.abs(gap) < 5) this.goal = null;
      else want = clamp(gap / 90, -1, 1);
    }
    this.v += (want * TOP_SPEED - this.v) * Math.min(1, dt * 5.5);
    if (!want && Math.abs(this.v) < 4) this.v = 0;

    let nx = clamp(this.x + this.v * dt, START, END);
    // Pushing on against either end of the road is not moving.
    if (nx === this.x && (nx === START || nx === END)) this.v = 0;
    if (this.x <= PICK_LEFT && nx > PICK_LEFT) {
      nx = PICK_LEFT;
      this.lift = { dir: 1, t: 0 };
      this.phi = 0;
    } else if (this.x >= PICK_RIGHT && nx < PICK_RIGHT) {
      nx = PICK_RIGHT;
      this.lift = { dir: -1, t: 0 };
      this.phi = Math.PI;
    }
    if (!this.state.open && this.x <= GATE && nx > GATE) {
      nx = GATE;
      this.v = 0;
      this.goal = null;
    }
    this.x = nx;
  }

  private set(name: string, attr: string, value: string | number) {
    this.el[name]?.setAttribute(attr, String(value));
  }

  /** Puts everything where it belongs. `ease` is how far the camera catches up, 0 to 1. */
  private paint(ease: number) {
    const { x, stage, lift } = this;
    const { led } = this.state;
    const set = this.set.bind(this);

    const w = (stage.clientWidth / Math.max(1, stage.clientHeight)) * 640;
    const lead = w * (w < 700 ? 0.3 : 0.36);
    const cam = clamp(x - lead - Math.max(0, 300 - lead) * (1 - smooth(x, 300, 800)), 0, Math.max(0, WORLD - w));
    this.camGap = Math.abs(cam - this.cam);
    this.cam += (cam - this.cam) * ease;
    set("svg", "viewBox", `${this.cam.toFixed(1)} 0 ${w.toFixed(1)} 640`);
    set("back", "transform", `translate(${(this.cam * 0.5).toFixed(1)} 0)`);
    if (this.hero) this.hero.style.transform = `translateX(${((-this.cam * stage.clientHeight) / 640).toFixed(1)}px)`;
    set("lit", "width", Math.max(0, x));

    // The robot's height: up the ramps, and onto the bike.
    let y = GROUND - 70 * (clamp((x - 1700) / 138, 0, 1) - clamp((x - 2662) / 138, 0, 1));
    y -= 126 * (smooth(x, 5610, 5750) - smooth(x, 6700, 6840));
    let bx = x;

    const sx = 3350;
    const sy = 370;
    const phi = lift ? this.phi : x < sx ? 0 : Math.PI;
    const reach = 160 + 134 * Math.sin(phi);
    const gx = sx - reach * Math.cos(phi);
    const gy = 346 - reach * Math.sin(phi);
    if (lift) {
      bx = gx;
      y = gy + 196;
    }
    const [ex, ey] = joint(sx, sy, gx, gy - 24, 155, 155, phi < Math.PI / 2 ? 1 : -1);
    const arm = `M${sx} ${sy}L${ex.toFixed(1)} ${ey.toFixed(1)}L${gx.toFixed(1)} ${(gy - 24).toFixed(1)}`;
    set("arm", "d", arm);
    set("arm2", "d", arm);
    set("elbow", "cx", ex.toFixed(1));
    set("elbow", "cy", ey.toFixed(1));
    set("claw", "transform", `translate(${gx.toFixed(1)} ${(gy - 8).toFixed(1)})`);

    const ox = clamp(x, OMNI[0], OMNI[1]);
    const kx = clamp(x, BIKE[0], BIKE[1]);
    set("omni", "transform", `translate(${ox.toFixed(1)} 0)`);
    set("ow1", "transform", `rotate(${((ox / 23) * DEG).toFixed(1)})`);
    set("ow2", "transform", `rotate(${((ox / 23) * DEG).toFixed(1)})`);
    set("bike", "transform", `translate(${kx.toFixed(1)} 0)`);
    set("bw1", "transform", `rotate(${((kx / 45) * DEG).toFixed(1)})`);
    set("bw2", "transform", `rotate(${((kx / 45) * DEG).toFixed(1)})`);

    // 0 neutral, 1 happy, 2 wide-eyed, 3 unimpressed
    let face = 0;
    if (lift) face = 2;
    if (between(x, 900, 1640) || between(x, 1840, 2662) || between(x, 5750, 6840) || x > 6900) face = 1;
    if (led === 1) face = 2;
    else if (led === 2 && between(x, 4560, 5460)) face = 3;
    [0, 1, 2, 3].forEach((i) => set(`e${i}`, "display", i === face ? "inline" : "none"));

    const lean = lift ? 0 : this.lean;
    const sway = lift ? Math.sin(lift.t * 22) * 7 : 0;
    const turn = Math.abs(this.look) < 0.12 ? 0.12 : this.look;
    set("bot", "transform", `translate(${bx.toFixed(1)} ${y.toFixed(1)})`);
    set("body", "transform", `rotate(${(lean + sway * 0.4).toFixed(2)} 0 ${-WHEEL}) scale(${turn.toFixed(3)} 1)`);
    set("eyes", "transform", `translate(${(Math.abs(lean) * 0.9).toFixed(1)} 0)`);
    set("ant", "transform", `rotate(${(-Math.abs(lean) * 1.8 + sway).toFixed(1)} -46 -292)`);
    set("hand", "transform", `rotate(${(lift ? 34 + sway * 3 : Math.abs(lean) * 5).toFixed(1)} 96 -150)`);
    set("wheel", "transform", `translate(0 ${-WHEEL}) rotate(${this.roll.toFixed(1)})`);

    set("door", "transform", `translate(0 ${this.doorY.toFixed(1)})`);
    const s = this.smoke;
    set("smoke", "opacity", s < 0 ? 0 : (0.75 - s * 0.45).toFixed(2));
    set("smoke", "transform", `translate(${(s * 18).toFixed(1)} ${(-Math.max(0, s) * 40).toFixed(1)})`);

    if (this.draw !== this.drawn) {
      this.drawn = this.draw;
      const at = this.sketchLength * this.draw;
      set("sketch", "stroke-dashoffset", (this.sketchLength - at).toFixed(1));
      const p = this.sketch.getPointAtLength(at);
      set("beam", "transform", `translate(0 ${p.y.toFixed(1)})`);
      set("pen", "transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    }
  }
}
