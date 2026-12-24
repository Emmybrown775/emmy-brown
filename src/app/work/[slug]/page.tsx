import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlobShape, StopArt } from "@/components/art";
import { Opening, toyFrame } from "@/components/project/opening";
import { StopView } from "@/components/project/stop";
import { Track } from "@/components/project/track";
import { CircuitToy } from "@/components/toys/circuit";
import { DrawingBoard } from "@/components/toys/drawing-board";
import { LedGrid } from "@/components/toys/led-grid";
import { WalletToy } from "@/components/toys/wallet";
import { getProject, nextProject, projects, titleParts, visibleStops, type Project } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} | EmmyCodes`,
    description: project.opening,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = nextProject(project.slug);
  const [start, last] = titleParts(project.title);

  return (
    <main>
      <section className="gutter pt-[clamp(28px,4vw,56px)]">
        <h1 className="-my-[.07em] font-heading text-[clamp(64px,17.2vw,262px)] leading-[.94] font-bold tracking-[-0.08em]">
          {start}
          <span className="text-green">{last}</span>
        </h1>
      </section>
      <Track>
        <Toy project={project} />
        {visibleStops(project).map((stop, i) => (
          <StopView key={stop.line} stop={stop} side={i % 2 ? "right" : "left"} />
        ))}
      </Track>
      <Link
        href={`/work/${next.slug}`}
        className="on-dark inset-focus relative z-[3] block bg-green px-5 py-[clamp(56px,8vw,120px)] text-center font-heading font-bold text-white hover:bg-charcoal"
      >
        <span className="block text-[22px]">Next stop</span>
        <span className="block text-[clamp(58px,13vw,200px)] leading-[.94] tracking-[-0.07em]">{next.title}</span>
      </Link>
    </main>
  );
}

function Toy({ project }: { project: Project }) {
  const { opening, links, art, blob } = project;
  // Only what the toy needs is sent to the browser.
  const words = { opening, links };
  switch (project.toy) {
    case "board":
      return <DrawingBoard project={words} />;
    case "arcade":
      return <LedGrid project={words} />;
    case "wallet":
      return <WalletToy project={words} blob={<BlobShape blob="soft" />} />;
    case "circuit":
      return <CircuitToy project={words} blob={<BlobShape blob="soft" />} />;
    default:
      return (
        <Opening
          project={words}
          toy={
            <div className={toyFrame}>
              <StopArt name={art} blob={blob} />
            </div>
          }
        />
      );
  }
}
