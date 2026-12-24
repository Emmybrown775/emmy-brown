import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { token } from "./tokens";

export const shareSize = { width: 1200, height: 630 };

/** A share picture: a full-size SVG scene with a headline over it. */
export function shareImage(scene: string, headline: React.ReactNode, fontSize: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${scene}</svg>`;
  return new ImageResponse(
    <div
      style={{ display: "flex", width: "100%", height: "100%", background: token("mint"), color: token("charcoal") }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={1200}
        height={630}
        src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "52px 60px",
          fontSize,
          lineHeight: 0.96,
          letterSpacing: "-0.055em",
        }}
      >
        {headline}
      </div>
    </div>,
    {
      ...shareSize,
      fonts: [
        {
          name: "Space Grotesk",
          weight: 700,
          data: readFileSync(join(process.cwd(), "src/assets/SpaceGrotesk-Bold.ttf")),
        },
      ],
    },
  );
}
