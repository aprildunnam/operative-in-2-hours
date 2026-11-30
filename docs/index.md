---
layout: home
hero:
  name: "Operative in 2 Hours"
  text: "From resume to interview."
  tagline: "ESPC26 · 105-minute fast track · Connected agents, Python skills & Work IQ"
  actions:
    - theme: brand
      text: Start your mission
      link: /lab/01-foundation
    - theme: alt
      text: Get the field kit
      link: /downloads
features:
  - title: Build the system yourself
    details: Import the solution and data, then connect a Hiring Agent to an interview specialist.
  - title: Turn a resume into a prep pack
    details: Intake, match, confirm one application, and use a Python skill to produce a Word document.
  - title: Schedule with supervision
    details: Find mutual availability through Work IQ and confirm one internal test invitation before it is sent.
---

## Built on Agent Academy

This ESPC workshop adapts **[Microsoft Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/), Modules 1, 2, 3, 5, 6, and 10**. Agent Academy supplies the scenario, data model, sample assets, skill procedures, and screenshots. All **162 original module images** are retained alongside core steps or optional reference walkthroughs.

This is a shortened learning path, **not** the complete course or its badge. Continue the [full curriculum](https://microsoft.github.io/agent-academy/operative-nextgen/) for full skill authoring, evaluations, safety configuration, workflows, oversight, and monitoring. [Credits and adaptation details](./credits).

## The useful end-to-end slice

Import the hiring foundation, create the **Hiring Agent**, connect a read-only **Interview Agent**, and process Avery's fictional resume. Confirm one application, generate its interview-prep Word pack, then use Work IQ to arrange an internal interviewer-preparation meeting.

This is fictional learning data, not an automated employment-decision system. A fit score is decision support for human review, never a hiring decision.

## Before you arrive {#before-you-arrive}

::: warning No pre-import does not mean no prerequisites
You import the solution and data **during** the lab. Creating tenants, provisioning environments/mailboxes, acquiring licenses, and waiting for administrative approvals do not fit in the 105-minute fast track.
:::

Bring:

- A laptop/browser with download and upload access and basic Copilot Studio familiarity. [Recruit NextGen](https://microsoft.github.io/agent-academy/recruit-nextgen/) is the preparation path.
- Access to [Copilot Studio's new experience](https://copilotstudio.preview.microsoft.com), using the **Microsoft Copilot harness**. Some rollout screens still say **GitHub Copilot harness**; this is not the coding assistant or the classic topic-based experience.
- Your own **non-production Dataverse environment** with **System Customizer** or **System Administrator** privileges for importing customizations, app access, and permission to create **and publish** agents.
- Copilot Studio license/trial and **Copilot Credits**, plus access to the course model **Claude Opus 5.5**. Resolve alternate model availability with the facilitator before the session and rehearse it.
- **Microsoft Dataverse MCP Server** available and allowed by environment/organizational policies. [MCP prerequisites](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp).
- **Work IQ**, including **People** and **Calendar**, available with the required tenant entitlements and permissions. Your organizer identity must be able to read mutual availability and create a calendar event.
- **Two controlled internal test identities in the same tenant**, both with provisioned Outlook mailboxes: you as organizer and a consenting test colleague as attendee. Do not use personal/production identities or the fictional candidate. Pairing is possible only when the consenting partner is an appropriate internal test attendee.
- Approval to use the specialist's **Maker-authenticated read-only Dataverse connection** in the controlled environment. Reads inherit the maker connection's data privileges; do not broadly share the agent or assume read-only means row isolation.

Need a foundation environment? Complete **steps 1–4** of [Recruit course setup](https://microsoft.github.io/agent-academy/recruit-nextgen/00-course-setup/) before arrival. That alone does not guarantee Work IQ or the second mailbox is available; confirm those separately.

## The two-hour running order

| Session time | Lab clock | Chapter / source |
| --- | --- | --- |
| 0–10 | — | Introduction and access check |
| 10–35 | 0–25 | 1. Import solution and seed data / Module 1 |
| 35–43 | 25–33 | 2. Create the Hiring Agent / Module 1 |
| 43–55 | 33–45 | 3. Intake skill and Dataverse MCP / Module 2 |
| 55–70 | 45–60 | 4. Connected Interview Agent / Module 3 |
| 70–90 | 60–80 | 5. Intake, match, one confirmed application / Module 5 |
| 90–100 | 80–90 | 6. Upload reference skill and generate one Word pack / Module 6 |
| 100–115 | 90–105 | 7. Work IQ and one confirmed internal test meeting / Module 10 |
| 115–120 | — | Questions and continuation |

**105 minutes is aggressive and unproven.** The source missions allocate **45 + 50 + 40 + 60 + 50 + 30 = 275 minutes**. This path saves time by reusing the supplied document-skill ZIP, copy/pasting procedures, and doing each useful task once. It has not been classroom-timed or run end-to-end in a live tenant.

## What we cut—and what stays

**Out of the core:** repeated Power Apps record verification, scope/refusal chats, duplicate and invalid-file scenarios, saved evaluations, Skill Builder/Python authoring, a second generated document, extra delegation/calendar probes, and mailbox double-checks. The Power App is still needed for the initial two CSV imports.

**Still required:** successful import status, correct first-save identity, least-privilege tool settings, the specialist's required publication, real IDs from successful tool operations, a downloadable Word attachment, and explicit confirmation plus event readback before claiming a calendar booking. Shortening testing does not remove these action/authorization boundaries.

We do not need Modules 7–9 to book this **internal** prep meeting. The safety rules needed from skipped Module 4 are carried into the supplied Interview Agent instructions; this is not a substitute for its complete safety exercises.

Use the [facilitator recovery plan](./facilitator#recovery-plan) if access or runtime delays make the full outcome impossible. Do not count an observed or failed task as completed.

**[Start: Import the foundation →](./lab/01-foundation)**
