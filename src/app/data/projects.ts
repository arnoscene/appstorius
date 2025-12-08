export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  thumbnail?: string;
  featured: boolean;
  embedEnabled: boolean;
}

export const projects: Project[] = [
  {
    id: "spelling-game",
    title: "Spelling Game",
    description: "Interactive spelling game built with GDevelop. Physics-based gameplay with draggable objects.",
    techStack: ["GDevelop", "Pixi.js", "Box2D Physics", "Canvas"],
    liveUrl: "https://appstorius.com",
    featured: true,
    embedEnabled: false,
  },
  {
    id: "brother-quest",
    title: "Brother Quest",
    description: "Multiplayer RPG game inspired by BrowserQuest. Real-time player interaction with WebSocket sync.",
    techStack: ["RWSDK", "Canvas", "WebSockets", "Cloudflare DO"],
    liveUrl: "https://livehub-showcase.arius.workers.dev",
    featured: true,
    embedEnabled: true,
  },
  {
    id: "risk-assessment",
    title: "Dynamic Risk Assessment",
    description: "PWA for creating risk assessments on-site. Offline-first with PDF export and QR code sharing.",
    techStack: ["Next.js", "PWA", "IndexedDB", "PDF Generation"],
    featured: true,
    embedEnabled: false,
  },
  {
    id: "manager-review",
    title: "Manager Review Board",
    description: "Real-time multiplayer Kanban for work order management. Handles 5000+ items with live sync.",
    techStack: ["WebSockets", "Virtual Scrolling", "Node.js"],
    featured: true,
    embedEnabled: false,
  },
  {
    id: "tesco-wons-mcp",
    title: "Work Order MCP Server",
    description: "Claude Desktop integration for natural language queries on work order data.",
    techStack: ["TypeScript", "MCP Protocol", "SQLite"],
    featured: false,
    embedEnabled: false,
  },
  {
    id: "maintenance-scheduler",
    title: "Maintenance Scheduler",
    description: "Staff scheduling application with conflict detection and coverage management.",
    techStack: ["Flask", "Python", "PostgreSQL"],
    featured: false,
    embedEnabled: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
