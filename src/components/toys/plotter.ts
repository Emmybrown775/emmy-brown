type Point = { x: number; y: number };
/** Move to a point, drawing or not, or lift the pen. */
type Order = (Point & { ink: boolean }) | "lift";

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-12, 0],
  ArrowRight: [12, 0],
  ArrowUp: [0, -12],
  ArrowDown: [0, 12],
};
/** The whiteboard is 580 units across in the drawing and 670 mm in real life. */
const mm = (v: number) => ((v / 580) * 670).toFixed(1);

/** The machine: takes orders as fast as you draw, and carries them out at its own pace. */
export class Plotter {
  private el: Record<string, SVGElement> = {};
  private calm = matchMedia("(prefers-reduced-motion: reduce)");
  private pen: Point = { x: 570, y: 522 };
  private hand: Point = { x: 570, y: 522 };
  private queue: Order[] = [];
  private penDown = false;
  private wait = 0;
  private ghost = "";
  private ink: string;
  private pressed = false;
  private keyed = false;
  private raf = 0;
  private last = 0;

  constructor(
    private board: SVGSVGElement,
    private label: HTMLElement,
    private code: HTMLElement,
  ) {
    board.querySelectorAll<SVGElement>("[data-r]").forEach((n) => {
      this.el[n.dataset.r!] = n;
    });
    this.ink = this.el.ink.getAttribute("d") ?? "";
    this.pose("Pen up", "M5");
  }

  destroy() {
    cancelAnimationFrame(this.raf);
  }

  press(x: number, y: number) {
    this.pressed = true;
    this.keyed = false;
    this.order(this.at(x, y), false);
  }

  move(x: number, y: number) {
    if (this.pressed) this.order(this.at(x, y), true);
  }

  release() {
    if (!this.pressed) return;
    this.pressed = false;
    this.queue.push("lift");
    this.wake();
  }

  /** Draws with the arrow keys. False for any other key. */
  key(name: string) {
    const by = ARROWS[name];
    if (!by) return false;
    if (!this.keyed) {
      this.keyed = true;
      this.order(this.hand, false);
    }
    this.order({ x: this.hand.x + by[0], y: this.hand.y + by[1] }, true);
    return true;
  }

  clear() {
    this.queue = [];
    this.ghost = "";
    this.ink = "";
    this.keyed = false;
    this.hand = { ...this.pen };
    this.penDown = false;
    this.wait = 0;
    this.el.ghost.setAttribute("d", "");
    this.el.ink.setAttribute("d", "");
    this.pose("Pen up", "M5");
  }

  private at(clientX: number, clientY: number): Point {
    const b = this.board.getBoundingClientRect();
    const k = Math.max(740 / b.width, 690 / b.height);
    return { x: 370 + (clientX - b.left - b.width / 2) * k, y: 345 + (clientY - b.top - b.height / 2) * k };
  }

  private order(to: Point, ink: boolean) {
    const x = Math.max(88, Math.min(652, to.x));
    const y = Math.max(68, Math.min(632, to.y));
    if (ink && Math.hypot(x - this.hand.x, y - this.hand.y) < 2.5) return;
    this.hand = { x, y };
    this.queue.push({ x, y, ink });
    this.ghost += `${ink ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    this.el.ghost.setAttribute("d", this.ghost);
    this.wake();
  }

  private wake() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    let t = this.calm.matches ? 1e6 : Math.min(0.04, Math.max(0, now - this.last) / 1000);
    this.last = now;
    let label = "";
    let code = "";
    while (t > 0 && this.queue.length) {
      // Raising and dropping the pen takes a moment.
      if (this.wait > 0) {
        const used = Math.min(this.wait, t);
        this.wait -= used;
        t -= used;
        if (this.wait > 0) break;
      }
      const next = this.queue[0];
      const wantDown = next !== "lift" && next.ink;
      if (wantDown !== this.penDown) {
        this.penDown = wantDown;
        this.wait = 0.11;
        label = wantDown ? "Pen down" : "Pen up";
        code = wantDown ? "M3 S1000" : "M5";
        if (wantDown) this.ink += `M${this.pen.x.toFixed(1)} ${this.pen.y.toFixed(1)}`;
        continue;
      }
      if (next === "lift") {
        this.queue.shift();
        continue;
      }
      const speed = (next.ink ? 430 : 900) + this.queue.length * 5;
      const dx = next.x - this.pen.x;
      const dy = next.y - this.pen.y;
      const gap = Math.hypot(dx, dy);
      const step = Math.min(gap, speed * t);
      if (gap > 0) {
        this.pen =
          step >= gap
            ? { x: next.x, y: next.y }
            : { x: this.pen.x + (dx * step) / gap, y: this.pen.y + (dy * step) / gap };
        t -= step / speed;
      }
      if (next.ink) this.ink += `L${this.pen.x.toFixed(1)} ${this.pen.y.toFixed(1)}`;
      label = next.ink ? "Pen down" : "Pen up";
      code = `${next.ink ? "G1" : "G0"} X${mm(this.pen.x - 80)} Y${mm(640 - this.pen.y)}`;
      if (step >= gap) this.queue.shift();
    }
    this.el.ink.setAttribute("d", this.ink);
    this.pose(label, code);
    this.raf = this.queue.length ? requestAnimationFrame(this.tick) : 0;
  };

  private pose(label: string, code: string) {
    const x = this.pen.x.toFixed(1);
    const y = this.pen.y.toFixed(1);
    this.el.beam.setAttribute("transform", `translate(0 ${y})`);
    this.el.car.setAttribute("transform", `translate(${x} ${y})`);
    this.el.tool.setAttribute("transform", `translate(0 ${this.penDown ? 0 : -12})`);
    this.el.led.setAttribute("fill", this.penDown ? "var(--color-screen)" : "#5B6361");
    if (label) this.label.textContent = label;
    if (code) this.code.textContent = code;
  }
}
