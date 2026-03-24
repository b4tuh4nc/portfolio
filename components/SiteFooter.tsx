import type { SiteData } from "@/lib/types";

type Props = {
  footer: SiteData["footer"];
};

export function SiteFooter({ footer }: Props) {
  return (
    <footer className="w-full bg-surface-container-lowest px-8 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="font-headline font-bold text-on-background">{footer.left}</div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-on-background/40">
          {footer.center}
        </div>
        <div className="flex gap-8">
          {footer.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-mono text-[10px] uppercase tracking-widest text-on-background/40 transition-colors hover:translate-x-1 hover:text-[#6BF09C]"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
