(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const moon = toggle?.querySelector(".theme-icon--moon");
  const sun = toggle?.querySelector(".theme-icon--sun");
  const STORAGE_KEY = "silicon-slate-theme";
  const CONTENT_KEY = "silicon-slate-content-v1";

  function setIcons(theme) {
    if (!moon || !sun) return;
    const isDark = theme === "dark";
    moon.hidden = isDark;
    sun.hidden = !isDark;
    moon.setAttribute("aria-hidden", isDark ? "true" : "false");
    sun.setAttribute("aria-hidden", !isDark ? "true" : "false");
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    setIcons(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
  }

  function initTheme() {
    let initial = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") initial = saved;
    } catch (_) {}
    applyTheme(initial);
  }

  toggle?.addEventListener("click", function () {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  function loadAdminContent() {
    try {
      const raw = localStorage.getItem(CONTENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = value ?? "";
  }

  function setLink(id, label, href) {
    const el = document.getElementById(id);
    if (!el) return;
    if (typeof label === "string") el.textContent = label;
    if (typeof href === "string") el.setAttribute("href", href);
  }

  function applySiteContent(site) {
    if (!site || typeof site !== "object") return;

    if (typeof site.logo === "string") {
      setText("siteLogo", site.logo);
      setText("footerLogo", site.logo);
    }

    if (typeof site.heroEyebrow === "string") setText("heroEyebrow", site.heroEyebrow);
    if (typeof site.heroTitleText === "string") setText("heroTitleText", site.heroTitleText);
    if (typeof site.heroTitleAccent === "string") setText("heroTitleAccent", site.heroTitleAccent);
    if (typeof site.heroDesc === "string") setText("heroDesc", site.heroDesc);

    if (site.heroPrimaryCta && typeof site.heroPrimaryCta === "object") {
      setLink("heroPrimaryCta", site.heroPrimaryCta.label, site.heroPrimaryCta.href);
    }
    if (site.heroSecondaryCta && typeof site.heroSecondaryCta === "object") {
      setLink("heroSecondaryCta", site.heroSecondaryCta.label, site.heroSecondaryCta.href);
    }

    if (typeof site.heroImageSrc === "string") {
      const img = document.getElementById("heroImage");
      if (img && img.tagName === "IMG") img.setAttribute("src", site.heroImageSrc);
    }

    if (typeof site.aboutTitleText === "string") setText("aboutTitleText", site.aboutTitleText);
    if (typeof site.aboutTitleAccent === "string") setText("aboutTitleAccent", site.aboutTitleAccent);
    if (typeof site.aboutP1 === "string") setText("aboutP1", site.aboutP1);
    if (typeof site.aboutP2 === "string") setText("aboutP2", site.aboutP2);

    if (site.projectsArchive && typeof site.projectsArchive === "object") {
      setLink("projectsArchiveLink", site.projectsArchive.label, site.projectsArchive.href);
    }

    if (typeof site.ctaTitleText === "string") setText("ctaTitleText", site.ctaTitleText);
    if (typeof site.ctaTitleAccent === "string") setText("ctaTitleAccent", site.ctaTitleAccent);
    if (typeof site.ctaDesc === "string") setText("ctaDesc", site.ctaDesc);

    if (site.email && typeof site.email === "object") {
      const emailEl = document.getElementById("ctaEmail");
      if (emailEl) {
        if (typeof site.email.address === "string") {
          const textNode = Array.from(emailEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
          if (textNode) textNode.textContent = ` ${site.email.address}`;
          else emailEl.appendChild(document.createTextNode(` ${site.email.address}`));
          emailEl.setAttribute("href", `mailto:${site.email.address}`);
        }
      }
      if (typeof site.email.footerLabel === "string" || typeof site.email.address === "string") {
        setLink("footerEmail", site.email.footerLabel ?? "Email", `mailto:${site.email.address ?? "hello@example.com"}`);
      }
    }

    if (site.socials && typeof site.socials === "object") {
      if (site.socials.linkedin) setLink("socialLinkedIn", site.socials.linkedin.label, site.socials.linkedin.href);
      if (site.socials.github) setLink("socialGitHub", site.socials.github.label, site.socials.github.href);
      if (site.socials.twitter) setLink("socialTwitter", site.socials.twitter.label, site.socials.twitter.href);

      if (site.socials.github) setLink("footerGitHub", site.socials.github.label ?? "GitHub", site.socials.github.href);
      if (site.socials.linkedin)
        setLink("footerLinkedIn", site.socials.linkedin.label ?? "LinkedIn", site.socials.linkedin.href);
    }

    if (typeof site.footerCopy === "string") setText("footerCopy", site.footerCopy);
  }

  function iconSvg(type) {
    if (type === "database") {
      return '<svg class="card-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>';
    }
    if (type === "cloud") {
      return '<svg class="card-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>';
    }
    return '<svg class="card-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>';
  }

  function renderSkills() {
    const data = window.PORTFOLIO_DATA?.skills;
    const el = document.getElementById("skillsGrid");
    if (!data || !el) return;
    el.innerHTML = data
      .map(
        (s) => `
      <li class="skill-card">
        <span class="skill-name">${escapeHtml(s.name)}</span>
        <span class="skill-cat">${escapeHtml(s.category)}</span>
      </li>`
      )
      .join("");
  }

  function renderProjects() {
    const data = window.PORTFOLIO_DATA?.projects;
    const el = document.getElementById("projectsGrid");
    if (!data || !el) return;
    el.innerHTML = data
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-card-top">
          ${iconSvg(p.icon || "terminal")}
          <span class="project-code-icon" aria-hidden="true">&lt;/&gt;</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.description)}</p>
        <ul class="project-tags">
          ${(p.tags || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const adminContent = loadAdminContent();
  if (adminContent?.portfolio && typeof adminContent.portfolio === "object") {
    window.PORTFOLIO_DATA = adminContent.portfolio;
  }

  initTheme();
  renderSkills();
  renderProjects();
  applySiteContent(adminContent?.site);
})();
