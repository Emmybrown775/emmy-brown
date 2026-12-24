import type { Project } from "@/content/projects";

/** The white card with the opening line, and the toy beside it. Shared by every toy. */
export function Opening({
  project,
  children,
  toy,
}: {
  project: Pick<Project, "opening" | "links">;
  /** Buttons and readouts under the line. */
  children?: React.ReactNode;
  toy: React.ReactNode;
}) {
  return (
    <div
      data-toy
      className="relative z-[2] mb-[clamp(100px,12vw,190px)] flex flex-wrap items-end justify-end gap-x-11 gap-y-7"
    >
      <div className="flex-[0_1_330px] rounded-[26px] bg-white px-[30px] py-[26px]">
        <p className="font-heading text-[clamp(25px,2.8vw,40px)] leading-[1.06] font-bold tracking-[-0.045em]">
          {project.opening}
        </p>
        {project.links && (
          <div className="mt-[22px] flex flex-wrap gap-[10px]">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} className={toyButton}>
                {l.text}
              </a>
            ))}
          </div>
        )}
        {children}
      </div>
      {toy}
    </div>
  );
}

export const toyButton =
  "inline-flex min-h-[52px] items-center rounded-full bg-charcoal px-[26px] text-[17px] font-bold text-white hover:bg-green";
export const toyStatus = "mt-[18px] font-heading text-[19px] leading-[1.4] font-semibold";
/** The size of the toy beside the card. */
export const toyFrame = "block w-full min-w-0 flex-[0_1_690px]";
