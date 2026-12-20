import { Children, Fragment, isValidElement } from "react";

import { TextLink } from "@/components/text-link";
import { siteUrl } from "@/lib/metadata";
import { CodeBlock } from "./code-block";
import { ComponentPreview } from "./component-preview";
import { DocsCode, DocsNote, DocsPropTable, DocsSection } from "./docs";
import { InstallCommand } from "./install-command";

type Props<T extends (props: never) => unknown> = Parameters<T>[0];

function codeBlock(code: string, language = "tsx") {
  return `\`\`\`${language}\n${code.trim()}\n\`\`\``;
}

function propTable({ title, props }: Props<typeof DocsPropTable>) {
  const cell = (value: string) => value.replaceAll("|", "\\|");
  const rows = props.map(
    (prop) =>
      `| \`${cell(prop.name)}\` | \`${cell(prop.type)}\` | ${prop.default ? `\`${cell(prop.default)}\`` : "-"} | ${cell(prop.description)} |`,
  );

  return [
    ...(title ? [`### ${title}`, ""] : []),
    "| Prop | Type | Default | Description |",
    "| --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

function list(children: React.ReactNode, ordered: boolean) {
  return Children.toArray(children)
    .map((item, index) => `${ordered ? `${index + 1}.` : "-"} ${inline(item)}`)
    .join("\n");
}

function inline(node: React.ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (!isValidElement<{ children?: React.ReactNode }>(child)) {
        return String(child);
      }

      const text = inline(child.props.children);

      switch (child.type) {
        case DocsCode:
          return `\`${text}\``;
        case TextLink: {
          const { href } = child.props as Props<typeof TextLink>;
          return href.startsWith("#")
            ? text
            : `[${text}](${new URL(href, siteUrl)})`;
        }
        case "strong":
          return `**${text}**`;
        case "em":
          return `_${text}_`;
        default:
          return text;
      }
    })
    .join("");
}

function blocks(node: React.ReactNode): string[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement<{ children?: React.ReactNode }>(child)) return [];

    const { children } = child.props;

    switch (child.type) {
      case DocsSection: {
        const { title } = child.props as Props<typeof DocsSection>;
        return [...(title ? [`## ${title}`] : []), ...blocks(children)];
      }
      case ComponentPreview: {
        const { code } = child.props as Props<typeof ComponentPreview>;
        return [codeBlock(code)];
      }
      case CodeBlock: {
        const { code, language } = child.props as Props<typeof CodeBlock>;
        return [codeBlock(code, language)];
      }
      case InstallCommand: {
        const { name, cli = "shadcn@latest add" } = child.props as Props<
          typeof InstallCommand
        >;
        return [codeBlock(`npx ${cli} ${name}`, "bash")];
      }
      case DocsPropTable:
        return [propTable(child.props as Props<typeof DocsPropTable>)];
      case DocsNote:
        return [`> ${inline(children)}`];
      case "p":
        return [inline(children)];
      case "h3":
        return [`### ${inline(children)}`];
      case "ul":
      case "ol":
        return [list(children, child.type === "ol")];
      case "div":
      case Fragment:
        return blocks(children);
      default:
        return [];
    }
  });
}

interface DocsMarkdownProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function createDocsMarkdown({
  title,
  description,
  children,
}: DocsMarkdownProps) {
  return `${[`# ${title}`, description, ...blocks(children)].join("\n\n")}\n`;
}
