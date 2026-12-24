import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Share images and the browser's theme colour can't use CSS variables, so they
 * read the token out of globals.css. The colours stay defined once.
 */
export function token(name: string) {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
  const hex = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!hex) throw new Error(`No colour token called ${name}`);
  return hex[1];
}
