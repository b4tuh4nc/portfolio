"use client";

import type { ExperienceItem, ProjectItem, SiteData, SkillRow } from "@/lib/types";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Tab = "meta" | "hero" | "projects" | "skills" | "exp" | "contact" | "footer";

const tabs: { id: Tab; label: string }[] = [
  { id: "meta", label: "Site" },
  { id: "hero", label: "Hero" },
  { id: "projects", label: "Projeler" },
  { id: "skills", label: "Tech DNA" },
  { id: "exp", label: "Deneyim" },
  { id: "contact", label: "İletişim" },
  { id: "footer", label: "Footer" },
];

function newProject(): ProjectItem {
  return {
    id: crypto.randomUUID(),
    featured: false,
    gridSpan: 4,
    category: "Kategori",
    title: "Yeni proje",
    description: "",
    tags: [],
    icon: "code",
  };
}

function newExperience(): ExperienceItem {
  return {
    id: crypto.randomUUID(),
    period: "2024 — PRESENT",
    title: "Ünvan",
    company: "Şirket",
    description: "",
    current: true,
  };
}

export default function AdminPage() {
  const [data, setData] = useState<SiteData | null>(null);
  const [tab, setTab] = useState<Tab>("meta");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/site");
      const j = (await r.json()) as SiteData;
      setData(j);
    } catch {
      setMessage("Veri yüklenemedi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save() {
    if (!data) return;
    setSaving(true);
    setMessage(null);
    try {
      const r = await fetch("/api/admin/site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        setMessage((err as { error?: string }).error || "Kayıt başarısız.");
        return;
      }
      setMessage("Kaydedildi. Ana sayfayı yenileyin.");
    } catch {
      setMessage("Ağ hatası.");
    } finally {
      setSaving(false);
    }
  }

  function exportJson() {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "site.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (loading || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background font-body text-on-background">
        <p className="font-label text-primary">Yükleniyor…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body text-on-background">
      <header className="sticky top-0 z-10 border-b border-outline-variant/20 bg-surface-container-low/95 px-4 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-xl font-bold text-primary">Admin</h1>
            <p className="font-label text-xs text-on-surface-variant">
              Şu an şifre yok; ileride{" "}
              <code className="text-secondary">middleware</code> ile koruyabilirsiniz.
              Vercel gibi sunucusuz barındırmada <code className="text-primary">data/site.json</code>{" "}
              diske yazılamayabilir; kalıcı düzenleme için VPS/Docker veya veritabanı düşünün.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className="rounded-lg border border-outline-variant/30 px-4 py-2 font-label text-sm hover:bg-surface-container-high"
            >
              Siteye dön
            </Link>
            <button
              type="button"
              onClick={exportJson}
              className="rounded-lg border border-outline-variant/30 px-4 py-2 font-label text-sm hover:bg-surface-container-high"
            >
              JSON indir
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="kinetic-gradient rounded-lg px-6 py-2 font-headline text-sm font-bold uppercase text-on-primary disabled:opacity-50"
            >
              {saving ? "Kaydediliyor…" : "Kaydet"}
            </button>
          </div>
        </div>
        {message ? (
          <p className="mx-auto mt-2 max-w-5xl font-label text-sm text-secondary-container">
            {message}
          </p>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 md:flex-row">
        <nav className="flex shrink-0 flex-row flex-wrap gap-2 md:w-48 md:flex-col">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-2 text-left font-label text-sm ${
                tab === t.id
                  ? "bg-primary/20 text-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0 flex-1 space-y-4">
          {tab === "meta" && (
            <fieldset className="space-y-3 rounded-xl border border-outline-variant/20 p-4">
              <legend className="px-2 font-label text-xs text-primary">Sayfa meta</legend>
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Site başlığı
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3 font-body"
                  value={data.meta.title}
                  onChange={(e) =>
                    setData({ ...data, meta: { ...data.meta, title: e.target.value } })
                  }
                />
              </label>
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Açıklama
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3 font-body"
                  value={data.meta.description}
                  onChange={(e) =>
                    setData({
                      ...data,
                      meta: { ...data.meta, description: e.target.value },
                    })
                  }
                />
              </label>
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Marka (navbar)
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3 font-body"
                  value={data.meta.brandName}
                  onChange={(e) =>
                    setData({ ...data, meta: { ...data.meta, brandName: e.target.value } })
                  }
                />
              </label>
            </fieldset>
          )}

          {tab === "hero" && (
            <fieldset className="space-y-3 rounded-xl border border-outline-variant/20 p-4">
              <legend className="px-2 font-label text-xs text-primary">Hero</legend>
              {(
                [
                  ["statusLine", "Durum satırı"],
                  ["nameHighlight", "Vurgulu isim"],
                  ["headlineLine2", "Alt başlık satırı"],
                  ["subtitle", "Paragraf"],
                  ["primaryCta", "Birincil buton"],
                  ["primaryCtaHref", "Birincil link (#)"],
                  ["secondaryCta", "İkincil buton"],
                  ["secondaryCtaHref", "İkincil link"],
                  ["codeFileName", "Kod dosya adı"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="block">
                  <span className="font-label text-[10px] uppercase text-on-surface-variant">
                    {label}
                  </span>
                  <input
                    className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3 font-body"
                    value={data.hero[key] as string}
                    onChange={(e) =>
                      setData({
                        ...data,
                        hero: { ...data.hero, [key]: e.target.value },
                      })
                    }
                  />
                </label>
              ))}
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Kod satırları (her satır ayrı)
                </span>
                <textarea
                  rows={12}
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3 font-mono text-sm"
                  value={data.hero.codeLines.join("\n")}
                  onChange={(e) =>
                    setData({
                      ...data,
                      hero: { ...data.hero, codeLines: e.target.value.split("\n") },
                    })
                  }
                />
              </label>
            </fieldset>
          )}

          {tab === "projects" && (
            <div className="space-y-4">
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Bölüm üst etiket
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.projects.sectionEyebrow}
                  onChange={(e) =>
                    setData({
                      ...data,
                      projects: { ...data.projects, sectionEyebrow: e.target.value },
                    })
                  }
                />
              </label>
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  Bölüm başlığı
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.projects.sectionTitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      projects: { ...data.projects, sectionTitle: e.target.value },
                    })
                  }
                />
              </label>
              <label className="block">
                <span className="font-label text-[10px] uppercase text-on-surface-variant">
                  İstatistik satırı
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.projects.statsLine}
                  onChange={(e) =>
                    setData({
                      ...data,
                      projects: { ...data.projects, statsLine: e.target.value },
                    })
                  }
                />
              </label>
              <div className="flex justify-between">
                <h4 className="font-headline text-lg font-bold">Projeler</h4>
                <button
                  type="button"
                  className="rounded-lg bg-primary/20 px-3 py-1 font-label text-sm text-primary"
                  onClick={() =>
                    setData({
                      ...data,
                      projects: {
                        ...data.projects,
                        items: [...data.projects.items, newProject()],
                      },
                    })
                  }
                >
                  + Ekle
                </button>
              </div>
              {data.projects.items.map((p, i) => (
                <div
                  key={p.id}
                  className="space-y-2 rounded-xl border border-outline-variant/20 p-4"
                >
                  <div className="flex justify-between">
                    <span className="font-label text-xs text-secondary">#{i + 1}</span>
                    <button
                      type="button"
                      className="text-sm text-error"
                      onClick={() =>
                        setData({
                          ...data,
                          projects: {
                            ...data.projects,
                            items: data.projects.items.filter((x) => x.id !== p.id),
                          },
                        })
                      }
                    >
                      Sil
                    </button>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Başlık</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.title}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, title: e.target.value };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Kategori</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.category}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, category: e.target.value };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">Açıklama</span>
                    <textarea
                      rows={3}
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={p.description}
                      onChange={(e) => {
                        const items = [...data.projects.items];
                        items[i] = { ...p, description: e.target.value };
                        setData({ ...data, projects: { ...data.projects, items } });
                      }}
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">Görsel URL</span>
                    <input
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={p.imageUrl || ""}
                      onChange={(e) => {
                        const items = [...data.projects.items];
                        items[i] = { ...p, imageUrl: e.target.value || undefined };
                        setData({ ...data, projects: { ...data.projects, items } });
                      }}
                    />
                  </label>
                  <div className="grid gap-2 md:grid-cols-3">
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Grid</span>
                      <select
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.gridSpan}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, gridSpan: Number(e.target.value) as 4 | 8 };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      >
                        <option value={4}>Dar (4)</option>
                        <option value={8}>Geniş (8)</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-2 pt-6">
                      <input
                        type="checkbox"
                        checked={p.featured}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, featured: e.target.checked };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                      <span className="text-sm">Öne çıkan (büyük görsel)</span>
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">İkon (Material)</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.icon || ""}
                        placeholder="memory, cloud_done…"
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, icon: e.target.value || undefined };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">
                      Etiketler (virgülle)
                    </span>
                    <input
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={p.tags.join(", ")}
                      onChange={(e) => {
                        const items = [...data.projects.items];
                        items[i] = {
                          ...p,
                          tags: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setData({ ...data, projects: { ...data.projects, items } });
                      }}
                    />
                  </label>
                  <div className="grid gap-2 md:grid-cols-2">
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Link etiketi</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.linkLabel || ""}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, linkLabel: e.target.value || undefined };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Link URL</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={p.linkUrl || ""}
                        onChange={(e) => {
                          const items = [...data.projects.items];
                          items[i] = { ...p, linkUrl: e.target.value || undefined };
                          setData({ ...data, projects: { ...data.projects, items } });
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "skills" && (
            <fieldset className="space-y-4 rounded-xl border border-outline-variant/20 p-4">
              <legend className="px-2 font-label text-xs text-primary">TECH_DNA</legend>
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Başlık</span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.skills.title}
                  onChange={(e) =>
                    setData({ ...data, skills: { ...data.skills, title: e.target.value } })
                  }
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Açıklama</span>
                <textarea
                  rows={2}
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.skills.description}
                  onChange={(e) =>
                    setData({
                      ...data,
                      skills: { ...data.skills, description: e.target.value },
                    })
                  }
                />
              </label>
              <SkillTable
                title={data.skills.coreTitle}
                onTitleChange={(v) =>
                  setData({ ...data, skills: { ...data.skills, coreTitle: v } })
                }
                rows={data.skills.coreLanguages}
                onRowsChange={(rows) =>
                  setData({ ...data, skills: { ...data.skills, coreLanguages: rows } })
                }
              />
              <SkillTable
                title={data.skills.infraTitle}
                onTitleChange={(v) =>
                  setData({ ...data, skills: { ...data.skills, infraTitle: v } })
                }
                rows={data.skills.infraOps}
                onRowsChange={(rows) =>
                  setData({ ...data, skills: { ...data.skills, infraOps: rows } })
                }
              />
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">
                  Sertifikalar bölüm başlığı
                </span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.skills.certificationsTitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      skills: { ...data.skills, certificationsTitle: e.target.value },
                    })
                  }
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Sertifikalar (virgül)</span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.skills.certifications.join(", ")}
                  onChange={(e) =>
                    setData({
                      ...data,
                      skills: {
                        ...data.skills,
                        certifications: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </label>
            </fieldset>
          )}

          {tab === "exp" && (
            <div className="space-y-4">
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Bölüm başlığı</span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.experience.title}
                  onChange={(e) =>
                    setData({
                      ...data,
                      experience: { ...data.experience, title: e.target.value },
                    })
                  }
                />
              </label>
              <div className="flex justify-between">
                <h4 className="font-headline text-lg font-bold">Chronology</h4>
                <button
                  type="button"
                  className="rounded-lg bg-primary/20 px-3 py-1 font-label text-sm text-primary"
                  onClick={() =>
                    setData({
                      ...data,
                      experience: {
                        ...data.experience,
                        items: [...data.experience.items, newExperience()],
                      },
                    })
                  }
                >
                  + Ekle
                </button>
              </div>
              {data.experience.items.map((ex, i) => (
                <div key={ex.id} className="space-y-2 rounded-xl border border-outline-variant/20 p-4">
                  <div className="flex justify-between">
                    <span className="font-label text-xs text-secondary">#{i + 1}</span>
                    <button
                      type="button"
                      className="text-sm text-error"
                      onClick={() =>
                        setData({
                          ...data,
                          experience: {
                            ...data.experience,
                            items: data.experience.items.filter((x) => x.id !== ex.id),
                          },
                        })
                      }
                    >
                      Sil
                    </button>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    <label className="block">
                      <span className="text-[10px] text-on-surface-variant">Dönem</span>
                      <input
                        className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                        value={ex.period}
                        onChange={(e) => {
                          const items = [...data.experience.items];
                          items[i] = { ...ex, period: e.target.value };
                          setData({ ...data, experience: { ...data.experience, items } });
                        }}
                      />
                    </label>
                    <label className="flex items-center gap-2 pt-6">
                      <input
                        type="checkbox"
                        checked={!!ex.current}
                        onChange={(e) => {
                          const items = [...data.experience.items];
                          items[i] = { ...ex, current: e.target.checked };
                          setData({ ...data, experience: { ...data.experience, items } });
                        }}
                      />
                      <span className="text-sm">Güncel iş</span>
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">Ünvan</span>
                    <input
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={ex.title}
                      onChange={(e) => {
                        const items = [...data.experience.items];
                        items[i] = { ...ex, title: e.target.value };
                        setData({ ...data, experience: { ...data.experience, items } });
                      }}
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">Şirket</span>
                    <input
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={ex.company}
                      onChange={(e) => {
                        const items = [...data.experience.items];
                        items[i] = { ...ex, company: e.target.value };
                        setData({ ...data, experience: { ...data.experience, items } });
                      }}
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] text-on-surface-variant">Açıklama</span>
                    <textarea
                      rows={3}
                      className="mt-1 w-full rounded bg-surface-container-lowest p-2"
                      value={ex.description}
                      onChange={(e) => {
                        const items = [...data.experience.items];
                        items[i] = { ...ex, description: e.target.value };
                        setData({ ...data, experience: { ...data.experience, items } });
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          )}

          {tab === "contact" && (
            <fieldset className="space-y-3 rounded-xl border border-outline-variant/20 p-4">
              <legend className="px-2 font-label text-xs text-primary">İletişim</legend>
              {(
                [
                  ["title", "Başlık"],
                  ["subtitle", "Alt metin"],
                  ["emailLabel", "E-posta etiketi"],
                  ["email", "E-posta"],
                  ["gitLabel", "Git etiketi"],
                  ["github", "GitHub / URL"],
                  ["locationLabel", "Konum etiketi"],
                  ["location", "Konum"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="block">
                  <span className="font-label text-[10px] uppercase text-on-surface-variant">
                    {label}
                  </span>
                  <input
                    className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                    value={data.contact[key] as string}
                    onChange={(e) =>
                      setData({
                        ...data,
                        contact: { ...data.contact, [key]: e.target.value },
                      })
                    }
                  />
                </label>
              ))}
            </fieldset>
          )}

          {tab === "footer" && (
            <fieldset className="space-y-3 rounded-xl border border-outline-variant/20 p-4">
              <legend className="px-2 font-label text-xs text-primary">Footer</legend>
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Sol metin</span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.footer.left}
                  onChange={(e) =>
                    setData({ ...data, footer: { ...data.footer, left: e.target.value } })
                  }
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-on-surface-variant">Orta</span>
                <input
                  className="mt-1 w-full rounded-lg bg-surface-container-lowest p-3"
                  value={data.footer.center}
                  onChange={(e) =>
                    setData({ ...data, footer: { ...data.footer, center: e.target.value } })
                  }
                />
              </label>
              <p className="font-label text-xs text-on-surface-variant">Linkler</p>
              {data.footer.links.map((l, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    placeholder="Etiket"
                    className="flex-1 rounded bg-surface-container-lowest p-2"
                    value={l.label}
                    onChange={(e) => {
                      const links = [...data.footer.links];
                      links[i] = { ...l, label: e.target.value };
                      setData({ ...data, footer: { ...data.footer, links } });
                    }}
                  />
                  <input
                    placeholder="https://"
                    className="flex-1 rounded bg-surface-container-lowest p-2"
                    value={l.href}
                    onChange={(e) => {
                      const links = [...data.footer.links];
                      links[i] = { ...l, href: e.target.value };
                      setData({ ...data, footer: { ...data.footer, links } });
                    }}
                  />
                  <button
                    type="button"
                    className="text-error"
                    onClick={() =>
                      setData({
                        ...data,
                        footer: {
                          ...data.footer,
                          links: data.footer.links.filter((_, j) => j !== i),
                        },
                      })
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="rounded-lg border border-outline-variant/30 px-3 py-1 text-sm"
                onClick={() =>
                  setData({
                    ...data,
                    footer: {
                      ...data.footer,
                      links: [...data.footer.links, { label: "LINK", href: "#" }],
                    },
                  })
                }
              >
                + Link
              </button>
            </fieldset>
          )}
        </div>
      </div>
    </div>
  );
}

function SkillTable({
  title,
  onTitleChange,
  rows,
  onRowsChange,
}: {
  title: string;
  onTitleChange: (v: string) => void;
  rows: SkillRow[];
  onRowsChange: (rows: SkillRow[]) => void;
}) {
  return (
    <div className="rounded-lg border border-outline-variant/10 p-3">
      <label className="mb-2 block">
        <span className="text-[10px] text-on-surface-variant">Başlık</span>
        <input
          className="mt-1 w-full rounded bg-surface-container-lowest p-2"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </label>
      {rows.map((row, i) => (
        <div key={i} className="mb-2 flex gap-2">
          <input
            className="flex-1 rounded bg-surface-container-lowest p-2"
            placeholder="Yetenek"
            value={row.name}
            onChange={(e) => {
              const next = [...rows];
              next[i] = { ...row, name: e.target.value };
              onRowsChange(next);
            }}
          />
          <input
            className="w-28 rounded bg-surface-container-lowest p-2"
            placeholder="98%"
            value={row.level}
            onChange={(e) => {
              const next = [...rows];
              next[i] = { ...row, level: e.target.value };
              onRowsChange(next);
            }}
          />
          <button
            type="button"
            className="text-error"
            onClick={() => onRowsChange(rows.filter((_, j) => j !== i))}
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="mt-1 text-sm text-primary"
        onClick={() => onRowsChange([...rows, { name: "", level: "" }])}
      >
        + Satır
      </button>
    </div>
  );
}
