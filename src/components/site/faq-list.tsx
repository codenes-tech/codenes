import { Plus } from "lucide-react";

type FaqItem = { q: string; a: string; href?: string; hrefLabel?: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold md:text-xl">
            {f.q}
            <Plus className="shrink-0 text-primary transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            {f.a}
            {f.href && (
              <>
                {" "}
                <a href={f.href} className="font-semibold text-primary underline">
                  {f.hrefLabel ?? "Saiba mais"}
                </a>
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
