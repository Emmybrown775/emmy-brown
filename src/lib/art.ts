import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ArtName } from "./art-names";

/** Reads a drawing at build time, so its SVG lands in the HTML and no script. */
export function readArt(name: ArtName) {
  const svg = readFileSync(join(process.cwd(), "src/assets/art", `${name}.svg`), "utf8");
  const viewBox = svg.match(/viewBox="([^"]+)"/)![1];
  const inner = svg.slice(svg.indexOf(">") + 1, svg.lastIndexOf("</svg>"));
  return { viewBox, inner, svg };
}
