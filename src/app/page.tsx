import { Footer } from "@/components/footer";
import { Road } from "@/components/road/road";
import { Stops } from "@/components/stops";
import { Videos } from "@/components/videos";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "EmmyCodes | I build robots. Drive this one.",
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <main>
        <Road>
          <h1 className="font-heading text-[clamp(40px,6.6vw,94px)] leading-[.96] font-bold tracking-[-0.055em]">
            I build robots. Drive this one.
          </h1>
          <p className="mt-[clamp(12px,1.6vw,22px)] max-w-[590px] text-[clamp(16px,1.35vw,19px)] leading-normal">
            {site.description}
          </p>
        </Road>
        <Stops />
        <Videos />
      </main>
      <Footer />
    </>
  );
}
