# Operative in 2 Hours | ESPC26

**[Open the workshop](https://aprildunnam.github.io/operative-in-2-hours/)**

An ESPC26 hands-on workshop based on Microsoft Agent Academy Operative NextGen **Modules 1, 2, 3, 5, 6, and 11**. Import the solution and data, build two connected agents, process a fictional resume, create a confirmed application, generate an interview-prep Word document, then evaluate and publish the Hiring Agent.

**Adapted from [Microsoft Agent Academy](https://microsoft.github.io/agent-academy/operative-nextgen/).** Continue the original course for its full curriculum and badge.

## Workshop chapters

| Chapter | Source module | Time |
| --- | --- | --- |
| [1. Import the foundation](docs/lab/01-foundation.md) | 1 | 25 min |
| [2. Create the Hiring Agent](docs/lab/02-agent.md) | 1 | 8 min |
| [3. Skills and live data](docs/lab/03-skills-and-data.md) | 2 | 12 min |
| [4. Connect the Interview Agent](docs/lab/04-connected-agent.md) | 3 | 15 min |
| [5. Intake, match, and apply](docs/lab/04-pipeline.md) | 5 | 20 min |
| [6. Generate the document](docs/lab/06-document.md) | 6 | 10 min |
| [7. Evaluate and publish](docs/lab/07-evaluate-and-publish.md) | 11 | 15 min |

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
