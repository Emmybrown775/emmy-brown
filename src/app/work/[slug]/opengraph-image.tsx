import { getProject, projects, titleParts } from "@/content/projects";
import { readArt } from "@/lib/art";
import { shareImage, shareSize } from "@/lib/share-image";
import { token } from "@/lib/tokens";

export const alt = "The project's drawing beside its name";
export const size = shareSize;
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!;
  const art = readArt(project.art);
  const path = "M-20 470C180 470 260 560 520 540C800 520 860 420 1220 440";
  const scene = `
    <g fill="none" stroke-linecap="round"><path d="${path}" stroke="${token("path")}" stroke-width="30"/><path d="${path}" stroke="${token("green")}" stroke-width="4" stroke-dasharray="2 14"/></g>
    <svg x="590" y="70" width="584" height="500" viewBox="-26 -22 292 250">
      <path d="M-10 90C0 6 80 -14 140 -10C220 -8 262 40 254 110C250 190 190 222 120 218C40 218 -20 180 -10 90Z" fill="${token(project.blob)}"/>
      <svg x="24" y="20" width="192" height="164.8" viewBox="${art.viewBox}">${art.inner}</svg>
    </svg>`;
  return shareImage(
    scene,
    [...titleParts(project.title)].map((word, i, all) => (
      <span key={i} style={{ color: token(i === all.length - 1 ? "green" : "charcoal") }}>
        {word}
      </span>
    )),
    104,
  );
}
