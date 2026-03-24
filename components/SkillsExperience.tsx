import type { SiteData } from "@/lib/types";

type Props = {
  skills: SiteData["skills"];
  experience: SiteData["experience"];
};

export function SkillsExperience({ skills, experience }: Props) {
  return (
    <section className="bg-surface py-32" id="exp">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-24 lg:grid-cols-2">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                {skills.title}
              </h2>
              <p className="max-w-md text-on-surface-variant">{skills.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border-l-4 border-primary bg-surface-container-low p-6">
                <h4 className="mb-4 font-label text-xs uppercase tracking-widest text-primary">
                  {skills.coreTitle}
                </h4>
                <ul className="space-y-3 font-body text-sm">
                  {skills.coreLanguages.map((s) => (
                    <li key={s.name} className="flex items-center justify-between">
                      <span className="text-on-surface">{s.name}</span>
                      <span className="text-[10px] text-on-surface-variant/40">{s.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border-l-4 border-secondary bg-surface-container-low p-6">
                <h4 className="mb-4 font-label text-xs uppercase tracking-widest text-secondary">
                  {skills.infraTitle}
                </h4>
                <ul className="space-y-3 font-body text-sm">
                  {skills.infraOps.map((s) => (
                    <li key={s.name} className="flex items-center justify-between">
                      <span className="text-on-surface">{s.name}</span>
                      <span className="text-[10px] text-on-surface-variant/40">{s.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8">
              <h4 className="mb-6 flex items-center gap-2 font-label text-xs uppercase tracking-widest text-on-surface-variant/60">
                <span className="material-symbols-outlined text-sm">shield</span>
                {skills.certificationsTitle}
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.certifications.map((c) => (
                  <div
                    key={c}
                    className="rounded border border-outline-variant/20 bg-surface-container px-4 py-2 font-label text-xs"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-12">
            <h3 className="flex items-center gap-4 font-headline text-3xl font-bold">
              <span className="h-[1px] w-12 bg-primary" />
              {experience.title}
            </h3>
            <div className="relative space-y-12 border-l border-outline-variant/20 pl-8">
              {experience.items.map((ex) => (
                <div key={ex.id} className="relative">
                  <div
                    className={`absolute -left-[41px] top-0 h-4 w-4 rounded-full border-4 border-surface ${
                      ex.current
                        ? "bg-primary shadow-[0_0_15px_rgba(173,198,255,0.5)]"
                        : "bg-outline-variant"
                    }`}
                  />
                  <div className="space-y-2">
                    <span
                      className={`inline-block rounded px-2 py-0.5 font-label text-[10px] ${
                        ex.current
                          ? "bg-primary/10 text-primary"
                          : "bg-surface-container-high text-on-surface-variant/60"
                      }`}
                    >
                      {ex.period}
                    </span>
                    <h4 className="font-headline text-xl font-bold">{ex.title}</h4>
                    <p className="font-label text-xs text-secondary-container">{ex.company}</p>
                    <p className="pt-2 text-sm leading-relaxed text-on-surface-variant">
                      {ex.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
