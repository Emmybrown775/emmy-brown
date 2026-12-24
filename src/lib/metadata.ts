import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description, address and share text for one page. The picture comes from opengraph-image.tsx. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: site.name, url: path, title, description },
    twitter: { card: "summary_large_image", creator: "@emmycodes775", title, description },
  };
}
