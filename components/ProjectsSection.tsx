import Image from "next/image";
import type { ProjectItem } from "@/lib/types";

function ProjectCard({ item }: { item: ProjectItem }) {
  const isLargeFeatured = item.featured && item.gridSpan === 8;

  if (isLargeFeatured) {
    return (
      <div
        className={`group relative overflow-hidden rounded-xl border border-outline-variant/10 bg-surface transition-all duration-500 hover:border-primary/30 md:col-span-8`}
      >
        {item.imageUrl ? (
          <div className="relative h-[400px] w-full">
            <Image
              src={item.imageUrl}
              alt=""
              fill
              className="object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width:768px) 100vw, 66vw"
            />
          </div>
        ) : (
          <div className="h-[400px] bg-surface-container-lowest" />
        )}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-surface via-surface/60 to-transparent p-8">
          <span className="mb-2 font-label text-xs tracking-widest text-secondary">
            {item.category}
          </span>
          <h3 className="mb-3 font-headline text-3xl font-bold">{item.title}</h3>
          <p className="mb-6 max-w-lg text-on-surface-variant">{item.description}</p>
          <div className="flex flex-wrap gap-4">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded bg-surface-container-high px-3 py-1 font-label text-[10px] uppercase text-on-background/70"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (item.gridSpan === 4) {
    return (
      <div
        className={`group flex flex-col justify-between rounded-xl border border-outline-variant/10 bg-surface-container-highest p-8 transition-colors hover:bg-surface-bright md:col-span-4`}
      >
        <div>
          {item.icon ? (
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <span className="material-symbols-outlined">{item.icon}</span>
            </div>
          ) : (
            <div className="mb-6 flex h-40 items-center justify-center overflow-hidden rounded-lg bg-surface-container-lowest">
              <span className="material-symbols-outlined text-5xl text-secondary/20">
                cloud_done
              </span>
            </div>
          )}
          <span className="mb-2 block font-label text-xs uppercase tracking-widest text-primary">
            {item.category}
          </span>
          <h3 className="mb-4 font-headline text-2xl font-bold">{item.title}</h3>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {item.description}
          </p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-outline-variant/10 pt-6">
          {item.linkLabel ? (
            <>
              <span className="font-label text-[10px] uppercase text-on-surface-variant">
                {item.linkLabel}
              </span>
              <a
                href={item.linkUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary"
              >
                <span className="material-symbols-outlined">open_in_new</span>
              </a>
            </>
          ) : (
            <div className="flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-outline-variant/20 bg-surface-container-lowest px-3 py-1 font-label text-[10px] text-on-surface/60"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* gridSpan 8, not featured — geniş kart */
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-outline-variant/10 bg-[#1a1a1a] md:col-span-8`}
    >
      <div className="absolute top-0 right-0 h-full w-64 -skew-x-12 translate-x-32 bg-primary/5 transition-transform duration-1000 group-hover:translate-x-24" />
      <div className="relative z-10 flex flex-col justify-between p-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <span className="mb-2 block font-label text-xs uppercase tracking-widest text-primary">
              {item.category}
            </span>
            <h3 className="mb-4 font-headline text-3xl font-bold">{item.title}</h3>
            <p className="mb-6 text-sm text-on-surface-variant">{item.description}</p>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-outline-variant/20 bg-surface-container-lowest px-3 py-1 font-label text-[10px] text-on-surface/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          {item.imageUrl ? (
            <div className="relative hidden min-h-[200px] md:block">
              <Image
                src={item.imageUrl}
                alt=""
                width={400}
                height={260}
                className="rounded-lg border border-outline-variant/30 grayscale transition-all duration-500 hover:grayscale-0"
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type Props = {
  sectionEyebrow: string;
  sectionTitle: string;
  statsLine: string;
  items: ProjectItem[];
};

export function ProjectsSection({
  sectionEyebrow,
  sectionTitle,
  statsLine,
  items,
}: Props) {
  return (
    <section className="bg-surface-container-low py-32" id="projects">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
              {sectionEyebrow}
            </span>
            <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
              {sectionTitle}
            </h2>
          </div>
          <div className="font-label text-sm text-on-surface-variant">{statsLine}</div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {items.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
