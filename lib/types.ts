export type ProjectItem = {
  id: string;
  featured: boolean;
  /** 8 = geniş, 4 = dar kart */
  gridSpan: 8 | 4;
  category: string;
  title: string;
  description: string;
  imageUrl?: string;
  tags: string[];
  icon?: string;
  linkUrl?: string;
  linkLabel?: string;
};

export type SkillRow = {
  name: string;
  level: string;
};

export type ExperienceItem = {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string;
  current?: boolean;
};

export type SiteData = {
  meta: {
    title: string;
    description: string;
    brandName: string;
  };
  hero: {
    statusLine: string;
    nameHighlight: string;
    headlineLine2: string;
    subtitle: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    codeFileName: string;
    codeLines: string[];
  };
  projects: {
    sectionEyebrow: string;
    sectionTitle: string;
    statsLine: string;
    items: ProjectItem[];
  };
  skills: {
    title: string;
    description: string;
    coreTitle: string;
    coreLanguages: SkillRow[];
    infraTitle: string;
    infraOps: SkillRow[];
    certificationsTitle: string;
    certifications: string[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    email: string;
    gitLabel: string;
    github: string;
    locationLabel: string;
    location: string;
  };
  footer: {
    left: string;
    center: string;
    links: { label: string; href: string }[];
  };
};
