export interface SupportArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  keywords: string[];
  steps: string[];
}

export const articles: SupportArticle[] = [
  {
    id: "KB-001",
    title: "Which Node.js version does AI Connect require?",
    category: "Installation",
    summary: "AI Connect requires Node.js 26 or newer.",
    keywords: ["node", "nodejs", "version", "engine", "installation", "npm"],
    steps: [
      "Check your installed version with node --version.",
      "AI Connect requires Node.js 26 or newer.",
      "If your version is older, install a compatible Node.js release.",
      "Open a new terminal and verify the version again."
    ]
  },
  {
    id: "KB-002",
    title: "Why are SDK package builds missing after installation?",
    category: "Build errors",
    summary: "Workspace packages may need to be built before dependent packages can run.",
    keywords: ["missing", "dist", "artifacts", "workspace", "build", "module"],
    steps: [
      "Navigate to the AI Connect repository root.",
      "Install dependencies using npm ci.",
      "Run npm run build from the repository root.",
      "Retry the development or test command.",
      "If the error continues, include the full error message in a support ticket."
    ]
  },
  {
    id: "KB-003",
    title: "Should I run npm commands from the repository root?",
    category: "Installation",
    summary: "Root-level commands coordinate the AI Connect workspace packages.",
    keywords: ["npm", "workspace", "root", "dev", "scripts", "commands"],
    steps: [
      "Open a terminal in the AI Connect repository root.",
      "Run npm ci to install the dependencies.",
      "Run npm run build to build the workspace packages.",
      "Run npm run dev to start the demo.",
      "Use root-level scripts when a task involves multiple workspace packages."
    ]
  },
  {
    id: "KB-004",
    title: "What should I do if the development server port is already in use?",
    category: "Development server",
    summary: "Another process may already be using the port requested by Vite.",
    keywords: ["vite", "port", "address", "in use", "server", "localhost"],
    steps: [
      "Read the terminal message to identify the occupied port.",
      "Check whether another development server is already running.",
      "Stop the old server if you no longer need it.",
      "Alternatively, start Vite using another available port.",
      "Check the new local URL printed by Vite."
    ]
  },
  {
    id: "KB-005",
    title: "Why do Playwright browser tests fail to launch?",
    category: "Testing",
    summary: "Playwright needs a compatible browser installation.",
    keywords: ["playwright", "chromium", "browser", "e2e", "tests", "launch"],
    steps: [
      "Check the browser launch error in the test output.",
      "Install the browser required by the project using its documented Playwright command.",
      "If the browser is installed in a custom location, verify the configured browser path.",
      "Run the affected test again.",
      "If it still fails, attach the complete browser launch error to your ticket."
    ]
  },
  {
    id: "KB-006",
    title: "How do I report an AI Connect integration problem?",
    category: "Account and integration",
    summary: "A useful support report includes the environment, steps, and exact error.",
    keywords: ["report", "bug", "issue", "integration", "account", "error", "support"],
    steps: [
      "Describe what you were trying to do.",
      "List the steps that reproduce the problem.",
      "Include your Node.js version and package versions.",
      "Copy the exact error message, removing secrets and personal credentials.",
      "Explain what you expected to happen and what happened instead."
    ]
  }
];
