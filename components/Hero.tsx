import type { SiteData } from "@/lib/types";

type Props = {
  hero: SiteData["hero"];
};

function CodeLine({ line }: { line: string }) {
  const trimmed = line.trim();
  if (trimmed.startsWith("//")) {
    return (
      <p className="pl-4 text-on-surface-variant/60">
        <span className="text-primary">{"//"}</span>
        {trimmed.slice(2)}
      </p>
    );
  }
  const kw = /^(use|fn|let|loop)\b/;
  const m = line.match(kw);
  if (m) {
    return (
      <p>
        <span className="text-primary">{m[1]}</span>
        {line.slice(m[1].length)}
      </p>
    );
  }
  if (line.includes("engine.")) {
    const [before, after] = line.split("engine.");
    return (
      <p className="pl-4">
        {before}
        <span className="text-secondary">engine.</span>
        <span className="text-secondary">{after}</span>
      </p>
    );
  }
  if (line.includes("::")) {
    return (
      <p className="pl-4">
        {line.split('"').map((part, i) =>
          i % 2 === 1 ? (
            <span key={i} className="text-tertiary">
              &quot;{part}&quot;
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </p>
    );
  }
  return <p className={trimmed.startsWith("}") ? "" : "pl-4"}>{line}</p>;
}

export function Hero({ hero }: Props) {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-8 pb-24 pt-28"
      id="hero"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
        <div className="absolute -right-20 top-1/4 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -left-20 bottom-1/4 h-[600px] w-[600px] rounded-full bg-secondary/5 blur-[120px]" />
      </div>
      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div className="flex items-center gap-3 font-label text-xs tracking-widest text-secondary-container">
            <span className="status-pulse animate-pulse" />
            {hero.statusLine}
          </div>
          <h1 className="font-headline text-5xl font-bold leading-tight tracking-[-0.04em] text-on-surface md:text-7xl lg:text-8xl">
            Hi, I&apos;m{" "}
            <span className="text-primary">{hero.nameHighlight}</span>,<br />{" "}
            {hero.headlineLine2}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={hero.primaryCtaHref}
              className="kinetic-gradient flex items-center gap-2 rounded-2xl px-8 py-4 font-headline font-bold uppercase tracking-wider text-on-primary transition-all hover:opacity-90"
            >
              {hero.primaryCta}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
            <a
              href={hero.secondaryCtaHref}
              className="rounded-2xl border border-secondary/10 bg-surface-container-high px-8 py-4 font-label text-sm uppercase tracking-widest text-secondary transition-all hover:bg-surface-bright"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-1 shadow-2xl">
            <div className="overflow-hidden rounded-lg bg-surface-container p-4 font-label text-sm leading-relaxed">
              <div className="mb-4 flex items-center gap-2 border-b border-outline-variant/10 pb-2">
                <div className="h-2 w-2 rounded-full bg-error/40" />
                <div className="h-2 w-2 rounded-full bg-tertiary/40" />
                <div className="h-2 w-2 rounded-full bg-secondary/40" />
                <span className="ml-2 text-[10px] text-on-surface-variant/50">
                  {hero.codeFileName}
                </span>
              </div>
              <div className="space-y-1">
                {hero.codeLines.map((line, i) => (
                  <CodeLine key={i} line={line} />
                ))}
                <p className="mt-4 animate-pulse text-secondary-container">
                  _ system_ready: true
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
