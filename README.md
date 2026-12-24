
# AI Connect Support Desk

A technical support desk built with React, TypeScript, and the TensorPass AI Connect SDK.

The application combines a searchable technical knowledge base, guided troubleshooting, browser-based support ticket management, and an optional AI-powered support assistant.

## Features

- **Knowledge base:** Search technical support articles by title, keywords, summaries, and troubleshooting steps.
- **Guided troubleshooting:** Follow practical instructions for common AI Connect development issues.
- **Support tickets:** Create, view, and track support tickets in the browser.
- **AI assistant:** Connect a supported AI account through TensorPass and ask technical questions.
- **Knowledge-grounded AI:** The assistant can search the support knowledge base through an AI Connect read-only tool.
- **Independent basic support:** Browse articles and create tickets without connecting an AI account.
- **Lazy loading:** Load the AI assistant separately when visitors open that section.
- **Automated tests:** Test knowledge-base search, support tools, and ticket storage.

## Technology

- React 19
- TypeScript
- Vite
- TensorPass AI Connect SDK
- TensorPass AI Connect React
- Node.js test runner
- Oxlint

## Requirements

- Node.js 26 or newer
- npm

## Getting started

Clone the repository and enter the project directory:

```bash
git clone <your-github-repository-url>
cd aiconnect-support-desk
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## AI Connect configuration

The knowledge base and ticket features work without AI Connect configuration.

To configure the optional AI assistant, create a local environment file:

```bash
cp .env.example .env.local
```

Add the legitimate public TensorPass configuration values issued for your application:

```env
VITE_TENSORPASS_SITE_KEY=
VITE_TENSORPASS_DEV_ID=
```

Do not invent credentials or commit `.env.local`.

Environment variables prefixed with `VITE_` are exposed to the browser. Never put private API keys, passwords, or other secrets in these variables.

Restart the development server after changing environment variables.

## How the AI integration works

The AI assistant uses:

- `AiConnect` to initialize the TensorPass client.
- `AiConnectProvider` to provide the AI connection context.
- `useAiChat` to manage assistant conversations.
- `ConnectButton` to let visitors connect a supported AI account.
- A read-only `ToolSource` to search the local support knowledge base.

The assistant is instructed to search support articles before answering technical questions, identify relevant article IDs, and avoid inventing undocumented solutions.

AI functionality depends on a supported account connection and valid application configuration. Basic support features remain available without it.

## Support tickets and data storage

This is a portfolio demonstration, not a production ticketing service.

Support tickets are stored in the visitor's browser using local storage. They are not transmitted to a remote support team or synchronized between devices.

A production implementation would require a secure backend, authentication, authorization, and server-side ticket storage.

## Project structure

```text
aiconnect-support-desk/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
├── src/
│   ├── components/
│   │   ├── AIExperience.tsx
│   │   └── AssistantPanel.tsx
│   ├── data/
│   │   └── articles.ts
│   ├── lib/
│   │   ├── searchArticles.ts
│   │   ├── supportTools.ts
│   │   └── ticketStorage.ts
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── tests/
│   ├── searchArticles.test.ts
│   ├── supportTools.test.ts
│   └── ticketStorage.test.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check code quality with Oxlint |
| `npm test` | Run automated tests |
| `npm run build` | Type-check and build the application |
| `npm run preview` | Preview the production build |

## Testing

Run the automated tests:

```bash
npm test
```

The test suite covers:

- Knowledge-base search and relevance.
- AI Connect support tool behavior.
- Support ticket creation, retrieval, and validation.

Run all local project checks:

```bash
npm run lint
npm test
npm run build
```

## Continuous integration

GitHub Actions is configured to run the following checks on pushes and pull requests:

1. Install project dependencies.
2. Run Oxlint.
3. Run automated tests.
4. Build the production application.

See `.github/workflows/ci.yml`.

## Privacy and security

- Never submit passwords, API keys, or private credentials in support questions or tickets.
- Do not place private secrets in frontend environment variables.
- The knowledge-base search tool is read-only.
- Ticket data remains in local browser storage in this demonstration.
- Local environment files are excluded from Git.

## Project purpose

This project demonstrates practical integration of the TensorPass AI Connect SDK into a usable technical support experience.

It focuses on accessible troubleshooting, knowledge-grounded AI assistance, automated testing, and keeping essential support features available independently of AI account connectivity.
