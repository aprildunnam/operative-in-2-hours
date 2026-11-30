# Operative in 2 Hours | ESPC26

A **105-minute hands-on workshop** inside a two-hour session: build a hiring agent with instructions, skills, and live Dataverse tools. Participants import their own solution and sample data during the lab.

**[Open the workshop site](https://aprildunnam.github.io/operative-in-2-hours/)**

**Adapted from [Microsoft Agent Academy: Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/), Missions 01, 02, and 05.** This is a shortened conference workshop, not the complete course or an Operative badge qualification.

## Workshop

- [Briefing and prerequisites](docs/index.md)
- [1. Import the foundation](docs/lab/01-foundation.md) — 30 minutes
- [2. Create the Hiring Agent](docs/lab/02-agent.md) — 15 minutes
- [3. Skills and live Dataverse data](docs/lab/03-skills-and-data.md) — 20 minutes
- [4. Intake, match, and apply](docs/lab/04-pipeline.md) — 30 minutes
- [5. Verify and debrief](docs/lab/05-verify.md) — 10 minutes
- [Facilitator guide and timing risks](docs/facilitator.md)
- [Asset downloads](docs/public/downloads)
- [Credits, license, and source revision](docs/credits.md)

**No pre-imported solution or agent is required.** A working tenant, Dataverse environment, suitable permissions, Copilot Studio preview access, available course model, Dataverse MCP, and Copilot Credits **are** required before arrival. Tenant creation, environment provisioning, and administrator approvals cannot be guaranteed within 105 minutes.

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

The site uses VitePress, with the project base path `/operative-in-2-hours/`. The included GitHub Actions workflow builds pull requests and deploys `main` to GitHub Pages when the repository's **Settings → Pages → Source** is **GitHub Actions**.

## Scope and status

The original three missions total 155 minutes. This adaptation reduces reading, supplies copy/paste skill procedures, uses one fictional candidate and one confirmed application, and moves saved evaluations and repeated test scenarios into extensions. No additional full module is in the core.

Timing is an estimate, not a measured classroom result. Instructions and screenshots were reviewed against the pinned upstream course; the complete workshop has not been run end-to-end in a live tenant. See the [facilitator rehearsal checklist](docs/facilitator.md#rehearsal-and-release-gate).

ESPC styling follows the supplied speaker template: deep navy, cyan, white, and green highlights. The original deck is not republished or modified. Microsoft-derived materials retain the [MIT license](LICENSE); event branding is excluded from that license.
