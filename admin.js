(function () {
  const CONTENT_KEY = "silicon-slate-content-v1";
  const SUPABASE_URL = "https://ynyetzsqjfttfwuzpizg.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlueWV0enNxamZ0dGZ3dXpwaXpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0NTI0MDksImV4cCI6MjA5MDAyODQwOX0.tI4MDuGFgxAHNxTNhm1d-nnDAdmdmMT70uKlIe6k1fk";

  let supabase;
  if (window.supabase) {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  const els = {
    status: document.getElementById("status"),
    saveBtn: document.getElementById("saveBtn"),
    resetBtn: document.getElementById("resetBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    exportDataJsBtn: document.getElementById("exportDataJsBtn"),
    importFile: document.getElementById("importFile"),
    importBtn: document.getElementById("importBtn"),
    // Auth elements
    loginOverlay: document.getElementById("loginOverlay"),
    adminMain: document.getElementById("adminMain"),
    loginForm: document.getElementById("loginForm"),
    loginEmail: document.getElementById("loginEmail"),
    loginPassword: document.getElementById("loginPassword"),
    loginStatus: document.getElementById("loginStatus"),
    logoutBtn: document.getElementById("logoutBtn"),
    logoutBtnContainer: document.getElementById("logoutBtnContainer"),
  };

  function setStatus(msg, kind = "info") {
    if (!els.status) return;
    const prefix = kind === "error" ? "Hata: " : kind === "ok" ? "OK: " : "";
    els.status.textContent = `${prefix}${msg}`;
  }

  function getValue(id) {
    const el = document.getElementById(id);
    if (!el) return "";
    return el.value ?? "";
  }

  function setValue(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = val ?? "";
  }

  function safeJsonParse(text) {
    try {
      const parsed = JSON.parse(text);
      return { ok: true, value: parsed };
    } catch (e) {
      return { ok: false, error: e?.message ?? "JSON parse hatası" };
    }
  }

  function download(filename, text, type = "application/json") {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function defaultSiteFromCurrentPage() {
    // İlk kurulumda mantıklı placeholder’lar.
    return {
      logo: "Silicon Slate",
      heroEyebrow: "System Architect & Developer",
      heroTitleText: "Building Systems with",
      heroTitleAccent: "Precision",
      heroDesc:
        "Buraya kısa bir tanıtım metni gelecek: dağıtık sistemler, düşük seviye optimizasyonlar ve bulut altyapısı üzerine odaklandığınızı anlatabilirsiniz.",
      heroPrimaryCta: { label: "View Projects", href: "#projects" },
      heroSecondaryCta: { label: "Contact Me", href: "#contact" },
      heroImageSrc: "https://placehold.co/520x620/1f2937/e2e8f0?text=Portre",
      aboutTitleText: "Behind the",
      aboutTitleAccent: "Source Code",
      aboutP1:
        "İlk paragraf: deneyiminiz, çalışma şekliniz ve teknik odağınız hakkında placeholder metin. İsterseniz yıl sayısı, sektör veya ürün örnekleri ekleyin.",
      aboutP2:
        "İkinci paragraf: mimari yaklaşım, güvenilirlik, performans veya öğrenmeye verdiğiniz önem gibi temaları burada genişletebilirsiniz.",
      projectsArchive: { label: "View Archive →", href: "#" },
      ctaTitleText: "Let's talk",
      ctaTitleAccent: "Architecture.",
      ctaDesc: "İş birliği veya danışmanlık için buraya kısa bir davet cümlesi ekleyin.",
      email: { address: "hello@example.com", footerLabel: "Email" },
      socials: {
        linkedin: { label: "LinkedIn", href: "#" },
        github: { label: "GitHub", href: "#" },
        twitter: { label: "Twitter", href: "#" },
      },
      footerCopy: "© 2025 Silicon Slate. Engineered with precision.",
    };
  }

  function loadContent() {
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

  function saveContent(content) {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  }

  function resetContent() {
    localStorage.removeItem(CONTENT_KEY);
  }

  function normalizePortfolioFromWindow() {
    const base = window.PORTFOLIO_DATA && typeof window.PORTFOLIO_DATA === "object" ? window.PORTFOLIO_DATA : {};
    return {
      skills: Array.isArray(base.skills) ? base.skills : [],
      projects: Array.isArray(base.projects) ? base.projects : [],
    };
  }

  function populateForm(content) {
    const site = content?.site ?? defaultSiteFromCurrentPage();
    const portfolio = content?.portfolio ?? normalizePortfolioFromWindow();

    setValue("logo", site.logo);
    setValue("footerCopy", site.footerCopy);

    setValue("heroEyebrow", site.heroEyebrow);
    setValue("heroTitleText", site.heroTitleText);
    setValue("heroTitleAccent", site.heroTitleAccent);
    setValue("heroDesc", site.heroDesc);

    setValue("heroPrimaryLabel", site.heroPrimaryCta?.label);
    setValue("heroPrimaryHref", site.heroPrimaryCta?.href);
    setValue("heroSecondaryLabel", site.heroSecondaryCta?.label);
    setValue("heroSecondaryHref", site.heroSecondaryCta?.href);
    setValue("heroImageSrc", site.heroImageSrc);

    setValue("aboutTitleText", site.aboutTitleText);
    setValue("aboutTitleAccent", site.aboutTitleAccent);
    setValue("aboutP1", site.aboutP1);
    setValue("aboutP2", site.aboutP2);

    setValue("archiveLabel", site.projectsArchive?.label);
    setValue("archiveHref", site.projectsArchive?.href);

    setValue("ctaTitleText", site.ctaTitleText);
    setValue("ctaTitleAccent", site.ctaTitleAccent);
    setValue("ctaDesc", site.ctaDesc);
    setValue("emailAddress", site.email?.address);
    setValue("linkedinHref", site.socials?.linkedin?.href);
    setValue("githubHref", site.socials?.github?.href);
    setValue("twitterHref", site.socials?.twitter?.href);

    setValue("skillsJson", JSON.stringify(portfolio.skills ?? [], null, 2));
    setValue("projectsJson", JSON.stringify(portfolio.projects ?? [], null, 2));
  }

  function buildContentFromForm() {
    const skillsRes = safeJsonParse(getValue("skillsJson"));
    if (!skillsRes.ok || !Array.isArray(skillsRes.value)) {
      throw new Error(`Skills JSON geçersiz. ${skillsRes.ok ? "" : skillsRes.error}`);
    }

    const projectsRes = safeJsonParse(getValue("projectsJson"));
    if (!projectsRes.ok || !Array.isArray(projectsRes.value)) {
      throw new Error(`Projects JSON geçersiz. ${projectsRes.ok ? "" : projectsRes.error}`);
    }

    const content = {
      site: {
        logo: getValue("logo").trim(),
        footerCopy: getValue("footerCopy").trim(),

        heroEyebrow: getValue("heroEyebrow").trim(),
        heroTitleText: getValue("heroTitleText").trim(),
        heroTitleAccent: getValue("heroTitleAccent").trim(),
        heroDesc: getValue("heroDesc").trim(),
        heroPrimaryCta: { label: getValue("heroPrimaryLabel").trim(), href: getValue("heroPrimaryHref").trim() },
        heroSecondaryCta: { label: getValue("heroSecondaryLabel").trim(), href: getValue("heroSecondaryHref").trim() },
        heroImageSrc: getValue("heroImageSrc").trim(),

        aboutTitleText: getValue("aboutTitleText").trim(),
        aboutTitleAccent: getValue("aboutTitleAccent").trim(),
        aboutP1: getValue("aboutP1").trim(),
        aboutP2: getValue("aboutP2").trim(),

        projectsArchive: { label: getValue("archiveLabel").trim(), href: getValue("archiveHref").trim() },

        ctaTitleText: getValue("ctaTitleText").trim(),
        ctaTitleAccent: getValue("ctaTitleAccent").trim(),
        ctaDesc: getValue("ctaDesc").trim(),

        email: { address: getValue("emailAddress").trim(), footerLabel: "Email" },
        socials: {
          linkedin: { label: "LinkedIn", href: getValue("linkedinHref").trim() || "#" },
          github: { label: "GitHub", href: getValue("githubHref").trim() || "#" },
          twitter: { label: "Twitter", href: getValue("twitterHref").trim() || "#" },
        },
      },
      portfolio: {
        skills: skillsRes.value,
        projects: projectsRes.value,
      },
      meta: {
        version: 1,
        updatedAt: new Date().toISOString(),
      },
    };

    return content;
  }

  function exportDataJs(portfolio) {
    const js =
      "/**\n" +
      " * Admin panelinden üretildi.\n" +
      " * Yalnızca skills/projects içerir.\n" +
      " */\n" +
      "window.PORTFOLIO_DATA = " +
      JSON.stringify({ skills: portfolio.skills ?? [], projects: portfolio.projects ?? [] }, null, 2) +
      ";\n";
    download("data.js", js, "text/javascript");
  }

  function wireEvents() {
    els.saveBtn?.addEventListener("click", () => {
      try {
        const content = buildContentFromForm();
        saveContent(content);
        setStatus("Kaydedildi. Siteyi önizleyip kontrol edebilirsin.", "ok");
      } catch (e) {
        setStatus(e?.message ?? "Kaydetme hatası", "error");
      }
    });

    els.resetBtn?.addEventListener("click", () => {
      resetContent();
      populateForm(null);
      setStatus("Tarayıcıdaki admin içeriği sıfırlandı.", "ok");
    });

    els.exportJsonBtn?.addEventListener("click", () => {
      try {
        const content = buildContentFromForm();
        download("content.json", JSON.stringify(content, null, 2));
        setStatus("content.json indirildi. Repoya commit/push yaparak kalıcı yayınlayabilirsin.", "ok");
      } catch (e) {
        setStatus(e?.message ?? "Export hatası", "error");
      }
    });

    els.exportDataJsBtn?.addEventListener("click", () => {
      try {
        const content = buildContentFromForm();
        exportDataJs(content.portfolio);
        setStatus("data.js indirildi (skills/projects). Dosyayı projedeki data.js ile değiştirip push edebilirsin.", "ok");
      } catch (e) {
        setStatus(e?.message ?? "Export hatası", "error");
      }
    });

    els.importBtn?.addEventListener("click", async () => {
      try {
        const file = els.importFile?.files?.[0];
        if (!file) {
          setStatus("İçe aktarmak için bir content.json seç.", "error");
          return;
        }
        const text = await file.text();
        const res = safeJsonParse(text);
        if (!res.ok) throw new Error(res.error);
        saveContent(res.value);
        populateForm(res.value);
        setStatus("İçe aktarıldı ve kaydedildi.", "ok");
      } catch (e) {
        setStatus(e?.message ?? "Import hatası", "error");
      }
    });
  }

  async function checkSession() {
    if (!supabase) return;
    const { data, error } = await supabase.auth.getSession();
    if (data?.session) {
      showAdmin();
    } else {
      showLogin();
    }
  }

  function showAdmin() {
    if (els.loginOverlay) els.loginOverlay.style.display = "none";
    if (els.adminMain) els.adminMain.style.display = "block";
    if (els.logoutBtnContainer) els.logoutBtnContainer.style.display = "block";
  }

  function showLogin() {
    if (els.loginOverlay) els.loginOverlay.style.display = "flex";
    if (els.adminMain) els.adminMain.style.display = "none";
    if (els.logoutBtnContainer) els.logoutBtnContainer.style.display = "none";
  }

  els.loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const email = els.loginEmail.value;
    const password = els.loginPassword.value;
    if (els.loginStatus) els.loginStatus.textContent = "Giriş yapılıyor...";

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (els.loginStatus) {
        els.loginStatus.textContent = `Hata: ${error.message}`;
        els.loginStatus.style.color = "red";
      }
    } else {
      showAdmin();
    }
  });

  els.logoutBtn?.addEventListener("click", async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    showLogin();
  });

  const existing = loadContent();
  populateForm(existing);
  wireEvents();
  checkSession();
  setStatus(existing ? "Mevcut admin içeriği yüklendi." : "Hazır. Düzenleyip Kaydet’e bas.", "info");
})();

