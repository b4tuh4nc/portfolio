(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const moon = toggle?.querySelector(".theme-icon--moon");
  const sun = toggle?.querySelector(".theme-icon--sun");
  const STORAGE_KEY = "silicon-slate-theme";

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

  initTheme();
  renderSkills();
  renderProjects();
})();
