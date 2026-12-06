import type { ReactNode } from "react";

/** Markdown mínimo (títulos, listas, citação, negrito, código) só para as páginas legais. Sem HTML cru. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

export function Markdown({ source }: { source: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      const items = list;
      out.push(
        <ul key={`l${out.length}`} className="ml-5 list-disc space-y-1">
          {items.map((t, i) => (
            <li key={i}>{inline(t)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const raw of source.split("\n")) {
    const line = raw.trimEnd();
    if (/^[-*] /.test(line)) {
      list.push(line.slice(2));
      continue;
    }
    flush();
    if (!line.trim()) continue;
    const key = `b${out.length}`;
    if (line.startsWith("# "))
      out.push(
        <h2 key={key} className="mt-2 text-3xl font-extrabold">
          {line.slice(2)}
        </h2>,
      );
    else if (line.startsWith("## "))
      out.push(
        <h3 key={key} className="mt-6 text-xl font-bold">
          {line.slice(3)}
        </h3>,
      );
    else if (line.startsWith("> "))
      out.push(
        <p
          key={key}
          role="note"
          className="rounded-xl border-2 border-primary bg-accent p-4 font-semibold text-accent-foreground"
        >
          {inline(line.slice(2))}
        </p>,
      );
    else out.push(<p key={key}>{inline(line)}</p>);
  }
  flush();
  return <div className="space-y-4 text-muted-foreground">{out}</div>;
}
