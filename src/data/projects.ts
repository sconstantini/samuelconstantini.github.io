// Projects shown on /projects.
// `repo` = public GitHub repo (stars, language and last update are fetched at build time).
// `post` = slug of a blog post about the project (optional).
export interface Project {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  url?: string;
  post?: string;
}

export const projects: Project[] = [
  {
    name: 'Account Manager Copilot',
    description: 'A growing library of AI skills for Key Account Managers, built for Claude.',
    tags: ['AI', 'KAM'],
    repo: 'sconstantini/account-manager-copilot',
  },
  {
    name: 'OpenOBD',
    description: 'Android car-maintenance app for a cheap OBD-II scanner, configured by your own LLM. Offline, no account, read-only.',
    tags: ['Open Source', 'Android', 'AI'],
    repo: 'sconstantini/OpenOBD',
    post: 'openobd-first-open-source',
  },
  {
    name: 'DataImobi',
    description: 'AI-powered market intelligence platform for real estate agencies and developers. Founder.',
    tags: ['Startup', 'Data', 'AI'],
    url: 'https://dataimobi.com.br',
  },
  {
    name: 'Job Agent',
    description: 'A team of AI agents that reads a job offer, researches the company and scores the fit against my CV.',
    tags: ['AI Agents', 'Python'],
    post: 'why-i-dont-trust-fully-agentic-workflows',
  },
  {
    name: 'Radar',
    description: 'Account-based prospecting cockpit: people maps, fit score and a task queue on top of a CRM.',
    tags: ['ABM', 'ICP', 'Browser Extension'],
    post: 'icp-in-2026',
  },
  {
    name: 'SaaS Copilot Extensions',
    description: 'Browser extensions that automate the repetitive parts of a CRM and a helpdesk, without ever sending on their own.',
    tags: ['Automation', 'Browser Extension'],
    post: 'boring-saas-browser-extensions',
  },
  {
    name: 'Songwriting Notebook',
    description: 'A local app where every line of a song keeps its chords, lyrics and recording together.',
    tags: ['Side Project', 'Music'],
    post: 'songwriting-notebook',
  },
  {
    name: 'Exact Sales Export',
    description: 'Python script to export lead data from the Exact Sales CRM.',
    tags: ['Python', 'CRM'],
    repo: 'sconstantini/exactsalesexport',
  },
  {
    name: 'Public Tenders Scraper',
    description: 'Educational web scraper of public tender summaries, used to study NLP text classification.',
    tags: ['Python', 'NLP'],
    repo: 'sconstantini/scraper-pesquisa-licitacoes',
  },
];
