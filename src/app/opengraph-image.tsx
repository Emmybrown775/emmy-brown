import { readArt } from "@/lib/art";
import { shareImage, shareSize } from "@/lib/share-image";
import { token } from "@/lib/tokens";

export const alt = "The robot on the road, with the words: I build robots. Drive this one.";
export const size = shareSize;
export const contentType = "image/png";

export default function Image() {
  const robot = readArt("robot-happy");
  const scene = `
    <g fill="${token("hills")}"><ellipse cx="760" cy="540" rx="340" ry="190"/><ellipse cx="1180" cy="540" rx="300" ry="130"/></g>
    <rect y="530" width="1200" height="100" fill="${token("green")}"/>
    <path d="M0 530H1200" stroke="${token("charcoal")}" stroke-width="5"/>
    <path d="M0 578H1200" stroke="#2A9450" stroke-width="7"/><path d="M0 578H920" stroke="${token("mint")}" stroke-width="7"/>
    <svg x="776" y="184" width="300" height="350" viewBox="${robot.viewBox}">${robot.inner}</svg>`;
  return shareImage(
    scene,
    ["I build robots.", "Drive this one."].map((line) => <span key={line}>{line}</span>),
    112,
  );
}
