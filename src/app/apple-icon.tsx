import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { token } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  const mark = readFileSync(join(process.cwd(), "public/brand/mark.svg")).toString("base64");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: token("mint"),
      }}
    >
      {}
      <img alt="" width={132} height={132} src={`data:image/svg+xml;base64,${mark}`} />
    </div>,
    size,
  );
}
