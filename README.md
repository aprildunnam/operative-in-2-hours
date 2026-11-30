# Operative in 2 Hours | ESPC26

**[Open the workshop](https://aprildunnam.github.io/operative-in-2-hours/)**

**Get hands-on with the Microsoft Copilot Harness in Copilot Studio and experience its power by building a multi-agent system with skills and MCP integration, with optional evaluations and publishing.**

This ESPC26 workshop uses a fictional hiring scenario to explore those building blocks. Create an orchestrator and a connected specialist, combine reusable skills with live Dataverse MCP tools, and generate a Word document with a Python-backed skill. Continue with the optional evaluation and publishing lab if you have time. The goal is practical experience with the harness and patterns you can apply to your own scenarios.

**Adapted from [Microsoft Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/), Modules 1, 2, 3, 5, and 6, with optional Module 11.** Continue the original course for its full curriculum and badge.

## Workshop chapters

| Chapter | Source module | Time |
| --- | --- | --- |
| [1. Import the foundation](docs/lab/01-foundation.md) | 1 | 25 min |
| [2. Create the Hiring Agent](docs/lab/02-agent.md) | 1 | 8 min |
| [3. Skills and live data](docs/lab/03-skills-and-data.md) | 2 | 12 min |
| [4. Connect the Interview Agent](docs/lab/04-connected-agent.md) | 3 | 15 min |
| [5. Intake, match, and apply](docs/lab/04-pipeline.md) | 5 | 20 min |
| [6. Generate the document](docs/lab/06-document.md) | 6 | 10 min |

### Optional lab

| Lab | Source module | Time |
| --- | --- | --- |
| [Evaluate and publish](docs/lab/07-evaluate-and-publish.md) | 11 | 15 min |

Each numbered workshop step includes an original source screenshot. The [field kit](docs/downloads.md) contains the solution, sample data, text procedures, and Agent Academy's reference document-skill ZIP.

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

[Troubleshooting](docs/troubleshooting.md) · [Optional practice](docs/extensions.md) · [Facilitator guide](docs/facilitator.md) · [Credits and source revision](docs/credits.md)

ESPC styling follows the supplied speaker template. The deck is not modified or republished. Microsoft-derived materials retain the [MIT license](LICENSE); event branding is excluded.

## Keep learning

- [Explore more on Agent Academy](https://aka.ms/agent-academy)
- [Learn more with April](https://learnwithapril.com)
