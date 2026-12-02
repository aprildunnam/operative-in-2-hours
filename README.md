# Operative in 2 Hours | ESPC26

**[Open the workshop](https://aprildunnam.github.io/operative-in-2-hours/)**

**Get hands-on with the Microsoft Copilot Harness in Copilot Studio and experience its power by building a multi-agent system with skills and MCP integration, with optional evaluations and publishing.**

In this ESPC26 workshop, create an orchestrator and a connected specialist, combine reusable skills with live Dataverse MCP tools, and create a confirmed application. Try the optional document-generation and evaluation and publishing labs if you have time. The goal is practical experience with the harness and patterns you can apply to your own scenarios.

**Adapted from [Microsoft Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/), Modules 1, 2, 3, and 5, with optional Modules 6 and 11.** This workshop covers selected modules. **Complete the full course at [aka.ms/agent-academy/operative-nextgen](https://aka.ms/agent-academy/operative-nextgen)** and follow its requirements to earn the Operative badge.

## Workshop chapters

| Chapter | Source module |
| --- | --- |
| [1. Import the foundation](docs/lab/01-foundation.md) | 1 |
| [2. Create the Hiring Agent](docs/lab/02-agent.md) | 1 |
| [3. Skills and live data](docs/lab/03-skills-and-data.md) | 2 |
| [4. Connect the Interview Agent](docs/lab/04-connected-agent.md) | 3 |
| [5. Intake, match, and apply](docs/lab/04-pipeline.md) | 5 |

### Optional labs

| Lab | Source module |
| --- | --- |
| [6. Generate the document](docs/lab/06-document.md) | 6 |
| [Evaluate and publish](docs/lab/07-evaluate-and-publish.md) | 11 |

Each numbered workshop step includes an original source screenshot. Downloads and instruction text are provided directly in the relevant labs.

## Run locally

Requires Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

VitePress uses `/operative-in-2-hours/` as its base path. GitHub Actions builds pull requests and deploys `main` to Pages; **Settings → Pages → Source** must be **GitHub Actions**.

## Supporting material

[Troubleshooting](docs/troubleshooting.md) · [Continue with Agent Academy](docs/extensions.md)

ESPC styling follows the supplied speaker template. The deck is not modified or republished. Microsoft-derived materials retain the [MIT license](LICENSE); event branding is excluded.

Source materials are pinned to [Agent Academy revision 0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8). ESPC names, logos, and supplied event artwork remain the property of their respective owners; the background is included only for this ESPC workshop context. This workshop does not claim ESPC or Microsoft endorsement.

## Keep learning

- [Complete the full Operative NextGen course](https://aka.ms/agent-academy/operative-nextgen)
- [Explore more on Agent Academy](https://aka.ms/agent-academy)
- [Learn more with April](https://learnwithapril.com)
