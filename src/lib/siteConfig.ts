export interface CategoryConfig {
  name: string;
  slug: string;
  description: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  accent: string;
}

export const siteConfig = {
  name: "TechOps Wire",
  tagline: "Excel, Windows, Linux and Cloud How-To Guides",
  description:
    "Step-by-step guides for Excel and Google Sheets, Windows and Linux, and everyday cloud and server tasks, written in plain English with the exact menus, formulas and commands.",
  // Set to true only on a preview deployment to keep it out of search engines.
  isStaging: false,
  productionUrl: "https://www.techopswire.com",

  get baseUrl() {
    return this.productionUrl;
  },

  // Byline used on every article. The site is run by a small team, so articles carry the
  // team name rather than individual names.
  teamName: "TechOps Wire Team",
  contactEmail: "info.techopswire@gmail.com",
  googleSiteVerification: "ZrghEub1-zRi1ld6WuvJLAb_Fo039b4oLjQbrV894QM",
  bingSiteVerification: "98533D5A610C8BB068BDE589D75E9C6F",
  foundedYear: 2026,

  categories: [
    {
      name: "Excel & Sheets",
      slug: "data-excel-automation",
      description: "Formulas, drop-down lists, duplicates, blank rows and other everyday spreadsheet jobs.",
      intro:
        "Guides for the spreadsheet tasks people search for most: removing duplicates, building drop-down lists, freezing columns, fixing #SPILL! errors and writing XLOOKUP and COUNTIF formulas. Each guide shows the menu path and the formula, and says which Excel versions support it.",
      metaTitle: "Excel and Google Sheets Guides",
      metaDescription:
        "Step-by-step Excel and Google Sheets guides: remove duplicates, drop-down lists, XLOOKUP, COUNTIF, freeze panes, blank rows and #SPILL! errors.",
      accent: "#15803d",
    },
    {
      name: "Cloud & Linux",
      slug: "cloud-infrastructure",
      description: "Linux commands, Ubuntu Server, Docker and AWS basics explained with working examples.",
      intro:
        "Plain explanations of Linux permissions and devices, installing Ubuntu Server, how Docker containers are put together, and choosing an AWS EC2 instance type. Commands are shown in full so you can copy them, with a note wherever a step changes system settings.",
      metaTitle: "Cloud, Linux and Docker Guides",
      metaDescription:
        "Practical guides to Linux permissions, Ubuntu Server installation, Docker container architecture, AWS EC2 instance types and cloud storage.",
      accent: "#1d4ed8",
    },
    {
      name: "AI & Dev Tools",
      slug: "ai-developer-tools",
      description: "ChatGPT limits and slowdowns, agentic AI, AI security and other developer topics.",
      intro:
        "Explainers for the AI tools people use at work: why ChatGPT slows down, what its file upload limits are, what agentic AI means and how companies protect data when staff use AI assistants.",
      metaTitle: "AI and Developer Tool Guides",
      metaDescription:
        "Clear explainers on ChatGPT speed and file upload limits, agentic AI, AI security posture management and developer APIs.",
      accent: "#7c3aed",
    },
    {
      name: "Windows & Mac",
      slug: "os-systems",
      description: "Windows 11 and Windows Server, Mac keyboard tricks, laptop resets, screenshots and system tools.",
      intro:
        "How-to guides for Windows PCs and servers: Windows 11 Home vs Pro, Task Manager, checking PC specs, factory resetting an HP laptop, taking screenshots on a Dell and planning for the Windows Server 2019 end of support.",
      metaTitle: "Windows and Mac How-To Guides",
      metaDescription:
        "Windows 11 and Windows Server how-to guides: Home vs Pro, Task Manager, PC specs, factory reset, screenshots, em dashes on Mac and end-of-support dates.",
      accent: "#b45309",
    },
  ] as CategoryConfig[],
};

export function getCategory(slug: string): CategoryConfig | undefined {
  return siteConfig.categories.find((c) => c.slug === slug);
}
