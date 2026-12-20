import { NextResponse, type NextRequest } from "next/server";

import { docsNavigation } from "@/lib/site-navigation";
import { createDocsMarkdown } from "../../../docs/_components/docs-markdown";

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = false;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await params;
  const { default: Page } = slug
    ? await import(`../../../docs/${slug[0]}/page`)
    : await import("../../../docs/page");

  return new NextResponse(createDocsMarkdown(Page().props), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}

export function generateStaticParams() {
  return docsNavigation
    .flatMap((group) => group.items)
    .map(({ href }) => ({ slug: href.split("/").slice(2) }));
}
