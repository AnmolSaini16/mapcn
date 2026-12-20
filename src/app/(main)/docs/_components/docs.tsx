import Link from "next/link";
import { Children, Fragment, isValidElement } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CopyPage } from "./copy-page";
import { createDocsMarkdown } from "./docs-markdown";
import { DocsToc } from "./docs-toc";
import { DocsSponsors } from "@/components/sponsor-logos";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

interface TocItem {
  title: string;
  slug: string;
}

// DocsHeader - Page title and description
interface DocsTitleProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

function DocsTitle({ title, description, action }: DocsTitleProps) {
  return (
    <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[1fr_auto]">
      <h1 className="text-foreground text-3xl font-[550] tracking-[-0.03em] md:text-[2rem]/9">
        {title}
      </h1>
      <div className="max-sm:order-last max-sm:mt-3">{action}</div>
      <p className="text-muted-foreground text-lg leading-relaxed text-balance">
        {description}
      </p>
    </div>
  );
}

function collectToc(children: React.ReactNode): TocItem[] {
  const items: TocItem[] = [];

  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue;

    if (child.type === Fragment) {
      const { children: nested } = child.props as {
        children?: React.ReactNode;
      };
      items.push(...collectToc(nested));
      continue;
    }

    if (child.type === DocsSection) {
      const { title } = child.props as DocsSectionProps;
      if (title) items.push({ title, slug: slugify(title) });
    }
  }

  return items;
}

// DocsLayout - Full page wrapper with nav
interface DocsLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
  toc?: TocItem[];
}

export function DocsLayout({
  title,
  description,
  children,
  prev,
  next,
  toc,
}: DocsLayoutProps) {
  const tocItems = toc ?? collectToc(children);

  return (
    <div className="flex min-w-0 flex-1">
      <div className="mx-auto flex max-w-[49rem] min-w-0 flex-1 flex-col pt-10 pb-20 lg:pt-14 lg:pl-8 xl:pr-8">
        <DocsTitle
          title={title}
          description={description}
          action={
            <CopyPage
              markdown={createDocsMarkdown({ title, description, children })}
            />
          }
        />
        <div className="mt-12 mb-16 space-y-14 [&>*:has(+[data-slot=docs-note])]:mb-6">
          {children}
        </div>
        {(prev || next) && (
          <div className="mt-auto flex justify-between gap-4 border-t pt-8">
            {prev ? (
              <Link href={prev.href} className="group flex flex-col gap-1">
                <span className="text-muted-foreground group-hover:text-foreground pl-5.5 text-sm transition-colors">
                  Previous
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <ChevronLeft className="size-4 shrink-0" />
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={next.href}
                className="group flex flex-col items-end gap-1"
              >
                <span className="text-muted-foreground group-hover:text-foreground pr-5.5 text-sm transition-colors">
                  Next
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  {next.title}
                  <ChevronRight className="size-4 shrink-0" />
                </span>
              </Link>
            )}
          </div>
        )}
        <DocsSponsors className="mt-12 xl:hidden" />
      </div>

      <aside className="hidden w-60 shrink-0 pl-8 xl:block">
        <div className="sticky top-16 -mx-3 flex max-h-[calc(100svh-7rem)] flex-col gap-8 pt-15">
          {tocItems.length > 0 && (
            <div className="scroll-fade no-scrollbar min-h-0 overflow-y-auto px-3">
              <DocsToc items={tocItems} />
            </div>
          )}
          <div className="shrink-0 px-3">
            <DocsSponsors />
          </div>
        </div>
      </aside>
    </div>
  );
}

// DocsSection - Content section with optional title
interface DocsSectionProps {
  title?: string;
  children: React.ReactNode;
}

export function DocsSection({ title, children }: DocsSectionProps) {
  const id = title ? slugify(title) : undefined;
  return (
    <section className="scroll-m-24 space-y-5" id={id}>
      {title && (
        <div className="group flex w-fit items-baseline gap-2">
          <h2 className="text-foreground text-xl font-semibold tracking-tight">
            {title}
          </h2>
          <a
            href={`#${id}`}
            aria-label={`Link to ${title}`}
            className="text-muted-foreground/60 hover:text-foreground text-xl font-semibold opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            #
          </a>
        </div>
      )}
      <div className="[&_em]:text-muted-foreground space-y-4 leading-[1.75] [&_strong]:font-medium [&>*:has(+[data-slot=docs-block])]:mb-6 [&>[data-slot=docs-block]:not(:last-child)]:mb-6 [&>ol]:list-decimal [&>ol]:space-y-2 [&>ol]:pl-5 [&>ol>li]:leading-[1.75] [&>p]:leading-[1.75] [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-5 [&>ul>li]:leading-[1.75]">
        {children}
      </div>
    </section>
  );
}

// DocsNote - Highlighted note/callout
interface DocsNoteProps {
  children: React.ReactNode;
}

export function DocsNote({ children }: DocsNoteProps) {
  return (
    <div
      data-slot="docs-note"
      className="bg-surface text-foreground/80 [&_strong]:text-foreground rounded-lg px-4 py-3 text-[0.9375rem] leading-relaxed [&_strong]:font-medium"
    >
      {children}
    </div>
  );
}

// DocsCode - Inline code
export function DocsCode({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <code
      className={cn(
        "bg-muted relative rounded-md px-1.5 py-0.5 font-mono text-sm",
        className,
      )}
    >
      {children}
    </code>
  );
}

// DocsPropTable - API reference table for component props
interface DocsPropTableProps {
  props: {
    name: string;
    type: string;
    default?: string;
    description: string;
  }[];
  title?: string;
}

export function DocsPropTable({ props, title }: DocsPropTableProps) {
  return (
    <div className="prop-table space-y-3 [.prop-table+&]:mt-8">
      {title && <h3 className="text-foreground font-semibold">{title}</h3>}
      <div className="overflow-hidden">
        <Table className="[&_tbody_tr:last-child]:border-b [&_td:first-child]:pl-0 [&_td:last-child]:pr-0 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0">
          <TableHeader>
            <TableRow>
              <TableHead className="h-10 text-xs font-medium">Prop</TableHead>
              <TableHead className="h-10 text-xs font-medium">Type</TableHead>
              <TableHead className="h-10 text-xs font-medium">
                Default
              </TableHead>
              <TableHead className="h-10 text-xs font-medium">
                Description
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {props.map((prop) => (
              <TableRow key={prop.name}>
                <TableCell className="py-3 align-top">
                  <DocsCode className="text-[13px]">{prop.name}</DocsCode>
                </TableCell>
                <TableCell className="py-3 align-top whitespace-normal">
                  <DocsCode className="text-foreground/70 text-xs">
                    {prop.type}
                  </DocsCode>
                </TableCell>
                <TableCell className="py-3 align-top">
                  <DocsCode className="text-foreground/70 text-xs whitespace-normal">
                    {prop.default ?? "—"}
                  </DocsCode>
                </TableCell>
                <TableCell className="text-foreground/70 min-w-[180px] py-3 text-sm leading-relaxed whitespace-normal">
                  {prop.description}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
