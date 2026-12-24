# AI Connect Support Desk

A modern technical support help centre built with **React, TypeScript, Vite, and the TensorPass AI Connect SDK**.

<p align="center">
  <a href="https://aiconnect-support-desk.vercel.app">
    <strong>View Live Application →</strong>
  </a>
</p>

<p align="center">
  <a href="https://github.com/komolafetemitope14/aiconnect-support-desk">GitHub Repository</a>
  ·
  <a href="https://aiconnect-support-desk.vercel.app">Live Demo</a>
</p>

---

## Application Preview

![AI Connect Support Desk homepage](docs/images/support-desk-homepage.png)

*The AI Connect Support Desk homepage, featuring knowledge-base search, support categories, and workspace navigation.*

## Overview

AI Connect Support Desk is a support portal designed to help developers find answers to common AI Connect installation, integration, and troubleshooting questions.

The application combines a searchable technical knowledge base, guided troubleshooting articles, support ticket submission, and an optional AI-powered support assistant.

It demonstrates how the TensorPass AI Connect SDK can be integrated into a practical support workflow while keeping essential help-centre features available to visitors who have not connected an AI account.

## Key Features

- **Support dashboard:** A clean help-centre interface with workspace navigation and support categories.
- **Knowledge base:** Search technical articles using keyword-based relevance scoring.
- **Guided troubleshooting:** Step-by-step solutions for common installation, build, development-server, and testing problems.
- **Support tickets:** Submit and view support requests using browser-based storage.
- **AI support assistant:** An optional conversational support experience using the TensorPass AI Connect React integration.
- **Knowledge-base tool:** A read-only `ToolSource` allows the AI assistant to search documented support articles.
- **Accessible basic support:** Knowledge-base search and ticket features do not require an AI account connection.
- **Automated validation:** Unit tests, linting, production builds, and GitHub Actions CI.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Type-safe development |
| Vite | Development server and production bundling |
| `@tensorpass/aiconnect` | TensorPass AI Connect SDK |
| `@tensorpass/aiconnect-react` | React integration, provider, and hooks |
| Node.js test runner | Automated unit testing |
| Oxlint | Code quality and linting |
| GitHub Actions | Continuous integration |
| Vercel | Production hosting and deployment |

## Getting Started

### Prerequisites

- Node.js 26 or newer
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/komolafetemitope14/aiconnect-support-desk.git
```

### 2. Enter the project directory

```bash
cd aiconnect-support-desk
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## AI Connect Configuration

The knowledge base, search, and ticket features work without AI Connect credentials.

To configure the optional AI assistant integration, create a `.env.local` file in the project root:

```env
VITE_TENSORPASS_SITE_KEY=
VITE_TENSORPASS_DEV_ID=
```

Add valid configuration values obtained through the appropriate TensorPass setup process.

Restart the development server after updating environment variables.

**Security:** Never commit private credentials, tokens, or secrets. Variables prefixed with `VITE_` are exposed to browser-side code and must not contain private secrets.

## How the AI Integration Works

The project uses the TensorPass AI Connect SDK and its React integration to provide an optional AI-assisted support experience.

A support knowledge-base tool is implemented using the SDK's `ToolSource` interface.

The tool exposes a read-only operation:

`search_support_articles`

When the assistant needs documented technical information, it can search the local knowledge base and use matching articles to formulate its response.

The assistant is instructed to:

- Prefer documented support articles when answering technical questions.
- Reference relevant knowledge-base article IDs.
- Avoid inventing undocumented commands or product behaviour.
- Recommend submitting a support ticket when the available documentation does not answer the question.

The standard support features remain available even when an AI account has not been connected.

## Support Ticket Storage

Support tickets are currently stored in the visitor's browser using `localStorage`.

This keeps the demonstration lightweight and allows visitors to submit and view tickets without a separate database service.

**Current limitation:** Tickets are stored locally in the browser where they were created. They are not synchronised between users or devices and do not yet provide a shared production ticket-management backend.

## Project Structure

```text
aiconnect-support-desk/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   └── images/
│       └── support-desk-homepage.png
├── src/
│   ├── components/
│   │   └── AssistantPanel.tsx
│   ├── data/
│   │   └── articles.ts
│   ├── lib/
│   │   ├── searchArticles.ts
│   │   ├── supportTools.ts
│   │   └── ticketStorage.ts
│   └── App.tsx
├── tests/
│   ├── searchArticles.test.ts
│   ├── supportTools.test.ts
│   └── ticketStorage.test.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.ts
```

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Check the code for linting issues |
| `npm test` | Run automated tests |
| `npm run build` | Type-check and build the production application |

## Testing and Quality

The project includes automated tests covering:

- Knowledge-base search and result matching.
- Empty and unrelated search queries.
- Support ticket creation and retrieval.
- Ticket validation and corrupted storage data.
- AI support-tool discovery and execution.
- Empty queries and unknown support-tool requests.

The project has successfully passed its validation checks:

| Check | Result |
|---|---|
| Automated tests | 21 passed |
| Lint | 0 warnings, 0 errors |
| Production build | Successful |
| GitHub Actions CI | Successful |

GitHub Actions automatically runs linting, tests, and the production build when changes are pushed or pull requests are opened.

## Deployment

The application is deployed to Vercel:

**[https://aiconnect-support-desk.vercel.app](https://aiconnect-support-desk.vercel.app)**

The production deployment is connected to the repository's `main` branch. New pushes to `main` trigger production deployments.

## Privacy and Security

- Basic support functionality does not require an AI account connection.
- AI assistance is optional and depends on a supported account connection and valid configuration.
- Support tickets are stored locally in the visitor's browser.
- Local environment files are excluded from Git.
- The knowledge-base search tool is read-only.
- No private credentials should be committed to the repository.

## Future Improvements

Potential improvements include:

- Backend ticket storage and synchronisation.
- User authentication and ticket ownership.
- Support-agent ticket management.
- More knowledge-base articles and troubleshooting guides.
- Additional integration and browser-level tests.
- Support analytics and reporting.

## Author

**Temitope Komolafe**

- GitHub: [@komolafetemitope14](https://github.com/komolafetemitope14)
- Project: [AI Connect Support Desk](https://github.com/komolafetemitope14/aiconnect-support-desk)
- Live application: [aiconnect-support-desk.vercel.app](https://aiconnect-support-desk.vercel.app)

Built as a portfolio project demonstrating practical AI Connect SDK integration, technical support workflows, React and TypeScript development, automated testing, and production deployment.

---

*Built with React, TypeScript, Vite, and TensorPass AI Connect.*
