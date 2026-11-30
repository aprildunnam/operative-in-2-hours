---
layout: home
hero:
  name: "Operative in 2 Hours"
  text: "Build a hiring agent that does real work."
  tagline: "ESPC26 · Amsterdam · 105 minutes hands-on · Instructions, skills & Dataverse MCP"
  actions:
    - theme: brand
      text: Start your mission
      link: /lab/01-foundation
    - theme: alt
      text: Get the field kit
      link: /downloads
features:
  - title: Import it yourself
    details: Bring an accessible Dataverse environment. Import the solution and seed data during the workshop.
  - title: Give the agent a procedure
    details: Build three focused skills, connect live tools, and inspect what the agent actually reads and writes.
  - title: Keep people in control
    details: Intake a fictional resume, explain weighted matches, and create an application only for a role you confirm.
---

## Built on Agent Academy

This ESPC workshop is **adapted from Microsoft's [Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/)**, concentrating on Missions **01, 02, and 05**. Agent Academy provides the original scenario, data model, sample data, skill procedures, and reference screenshots. Follow the [full course](https://microsoft.github.io/agent-academy/operative-nextgen/) for connected agents, safety controls, workflows, documents, evaluations, and publishing.

This workshop does **not** complete the full Operative curriculum or earn its badge. [Credits and adaptation details](./credits).

## Your mission

Build a **Hiring Agent** using the **Microsoft Copilot harness** in the new Copilot Studio experience. Import the hiring data model, author skills, and connect the **Microsoft Dataverse MCP Server**. End with linked Candidate, Resume, and Job Application records you can verify in the **Hiring Hub** app.

This is a fictional learning scenario, not an automated employment-decision system. Use only the supplied fictional resumes. Human reviewers remain responsible for decisions; a model's fit score is not a hiring decision.

## Before you arrive

::: warning No pre-import required does not mean no prerequisites
You perform the solution and CSV imports **during** the lab. You must already have access to a working environment. Creating a tenant, provisioning Dataverse, obtaining licenses, and waiting for administrative approval are outside the 105-minute budget.
:::

Confirm each item before the session:

- A laptop with a current desktop browser, download/upload access, and two browser tabs.
- A work or school account with access to [Copilot Studio's new experience](https://copilotstudio.preview.microsoft.com), not just the classic topic-based experience. Some screens still call the **Microsoft Copilot harness** the **GitHub Copilot harness**; this is not the coding assistant.
- A **non-production Power Platform environment with Dataverse**, and **System Customizer** or **System Administrator** privileges to import tables, plus permission to create agents and use the Hiring Hub model-driven app.
- A Copilot Studio license/trial and **Copilot Credits** for building and testing. Trial availability and tenant restrictions vary; do not assume everyone can start a trial at the event.
- **Microsoft Dataverse MCP Server** available in **Add tool → Model Context Protocol (MCP)**, allowed by your environment settings and organizational policies. Your administrator may need to enable it. [Dataverse MCP prerequisites](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp).
- Access to the upstream course model, **Claude Opus 5.5**, in the agent model picker. If unavailable, resolve the model choice with the facilitator before the session; an alternate model requires a rehearsal rather than an assumption of equivalent behavior.
- Basic Copilot Studio familiarity: create/save an agent, use Preview, and navigate an environment. [Recruit NextGen](https://microsoft.github.io/agent-academy/recruit-nextgen/) is the preparation path.

Need an environment? Complete **steps 1–4** of [Agent Academy Recruit course setup](https://microsoft.github.io/agent-academy/recruit-nextgen/00-course-setup/) before arrival. The SharePoint setup in step 5 is not needed here.

## The two-hour running order

All lab clocks below start **after** the introduction.

| Session time | Lab clock | Activity |
| --- | --- | --- |
| 0–10 min | — | Welcome, architecture, access check |
| 10–40 min | 0–30 | Import solution, publish, and import both CSVs |
| 40–55 min | 30–45 | Create and scope the Hiring Agent |
| 55–75 min | 45–65 | Add intake skill and Dataverse MCP; prove a live read |
| 75–105 min | 65–95 | Intake one resume, match roles, create one confirmed application |
| 105–115 min | 95–105 | Deduplication, not-found check, and debrief |
| 115–120 min | — | Questions and next steps |

**105 minutes is the target, not a guarantee.** Imports, model calls, authentication, and preview rollouts vary. Every chapter includes an exit checkpoint. If you fall behind, use [troubleshooting](./troubleshooting) and the [facilitator's recovery plan](./facilitator#recovery-plan), not an unverified shortcut.

## What we deliberately leave out

The original missions allocate **45 + 50 + 60 = 155 minutes**. To protect hands-on time, this workshop supplies ready-to-paste procedures, reduces conceptual reading, uses one candidate and one application, and moves publishing, saved evaluations, multi-file intake, and extra error scenarios into [extensions](./extensions). Modules 3–4 are not prerequisites for this selected path: no Interview Agent or model-comparison exercise is needed.

We still keep least-privilege tools, explicit user confirmation, trace inspection, record verification, and basic failure checks. These are not optional polish.

**[Start Chapter 1: Import the foundation →](./lab/01-foundation)**
