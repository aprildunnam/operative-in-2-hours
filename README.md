# Operative in 2 Hours | ESPC26

**[Open the workshop](https://aprildunnam.github.io/operative-in-2-hours/)**

A **105-minute fast track** through Microsoft Agent Academy Operative NextGen **Modules 1, 2, 3, 5, 6, and 10**, inside a two-hour conference session. Attendees import the solution/data, build two connected agents, intake and match a resume, create one confirmed application, generate an interview-prep Word document, and book one supervised internal test meeting.

**Adapted from [Microsoft Agent Academy](https://microsoft.github.io/agent-academy/operative-nextgen/).** This is not the full curriculum or an Operative badge qualification.

## Core workshop

| Chapter | Source module | Target |
| --- | --- | --- |
| [1. Import the foundation](docs/lab/01-foundation.md) | 1 | 25 min |
| [2. Create the Hiring Agent](docs/lab/02-agent.md) | 1 | 8 min |
| [3. Skills and live data](docs/lab/03-skills-and-data.md) | 2 | 12 min |
| [4. Connect the Interview Agent](docs/lab/04-connected-agent.md) | 3 | 15 min |
| [5. Intake, match, and apply](docs/lab/04-pipeline.md) | 5 | 20 min |
| [6. Generate the document](docs/lab/06-document.md) | 6 | 10 min |
| [7. Schedule the prep meeting](docs/lab/07-scheduling.md) | 10 | 15 min |

We use Agent Academy's **reference document-skill ZIP**, not an in-session Skill Builder. Repeated Power Apps record inspections, scope/error/deduplication tests, saved evaluations, multiple document generations, and independent calendar probes are **outside the core**. Each retained numbered UI step includes an original source screenshot; all **162 original images** remain in the core or optional references.

**No pre-imported solution or agent is required.** A working Dataverse environment, licenses/credits, permissions to create and publish agents, harness/model access, Dataverse MCP, Work IQ People/Calendar, and **two controlled internal test identities with provisioned Outlook mailboxes** must be ready before arrival. Read [prerequisites](docs/index.md) and the [facilitator guide](docs/facilitator.md).

**105 minutes is an aggressive planning target, not a measured result.** The original six missions total 275 minutes. The shortened lab has not been run end-to-end in a live tenant or timed with a class. A timed rehearsal is required before promising the complete outcome.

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

[Field kit](docs/downloads.md) · [Troubleshooting](docs/troubleshooting.md) · [Optional practice](docs/extensions.md) · [Credits and source revision](docs/credits.md)

ESPC styling follows the supplied speaker template. The deck is not modified or republished. Microsoft-derived materials retain the [MIT license](LICENSE); event branding is excluded.
