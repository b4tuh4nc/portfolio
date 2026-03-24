import fs from "fs/promises";
import path from "path";
import type { SiteData } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "site.json");

export function getDefaultSiteData(): SiteData {
  return {
    meta: {
      title: "Portfolio",
      description: "",
      brandName: "PROTOCOL_CE",
    },
    hero: {
      statusLine: "SYSTEM_STATUS: ACTIVE",
      nameHighlight: "Your Name",
      headlineLine2: "Computer Engineer",
      subtitle: "",
      primaryCta: "Initialize Sequence",
      primaryCtaHref: "#projects",
      secondaryCta: "View_Core_Stack",
      secondaryCtaHref: "#exp",
      codeFileName: "init.rs",
      codeLines: ["// add code in admin"],
    },
    projects: {
      sectionEyebrow: "Deployment_History",
      sectionTitle: "ENGINEERING_MODULES",
      statsLine: "TOTAL_SHIPPED: 0",
      items: [],
    },
    skills: {
      title: "TECH_DNA",
      description: "",
      coreTitle: "Core_Languages",
      coreLanguages: [],
      infraTitle: "Infra_Ops",
      infraOps: [],
      certificationsTitle: "Certifications_Log",
      certifications: [],
    },
    experience: {
      title: "CHRONOLOGY",
      items: [],
    },
    contact: {
      title: "Let's Connect",
      subtitle: "",
      emailLabel: "encrypted_mail",
      email: "",
      gitLabel: "git_identity",
      github: "",
      locationLabel: "current_node",
      location: "",
    },
    footer: {
      left: "PORTFOLIO",
      center: "",
      links: [],
    },
  };
}

export async function loadSiteData(): Promise<SiteData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as SiteData;
  } catch {
    return getDefaultSiteData();
  }
}

export async function saveSiteData(data: SiteData): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}
