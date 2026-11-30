# Facilitator guide

## Revised scope {#recommendation}

The core now covers **Modules 1, 2, 3, 5, 6, and 10**. Their original estimates total **275 minutes**. The **105-minute target is an aggressive fast track**, not a validated completion promise.

The key tradeoff is Module 6's explicitly supported **reference-skill lane**: upload the supplied ZIP rather than authoring it with a Skill Builder agent. This teaches installation, grounding, routing, and document generation, **not Python/skill authoring**. Keep that distinction in the session description.

We remove repeated Power Apps inspections, extra scope/routing/error/deduplication tests, saved evaluations, repeated document generation, the independent calendar probe, and attendee-mailbox inspection. Every retained numbered core step has a source image. All 162 original images remain in the core or optional references.

## Provisioning boundary and new prerequisites {#provisioning-boundary}

Attendees still import the solution/data and create/configure both agents, skills, and connections themselves. A reference ZIP is a downloadable course asset, **not a pre-provisioned environment**.

Before arrival, confirm the [complete prerequisite list](./index#before-you-arrive), especially:

- Permission to publish the specialist; it must be published before connection and after scheduling changes.
- Work IQ People/Calendar access and organizational approvals.
- Two controlled internal test users with provisioned Outlook mailboxes and consent to send a real test invitation.
- A controlled, appropriately restricted Maker Dataverse connection for the specialist. Read-only actions do not limit which rows its identity can read.

These are material additional requirements over the earlier three-module version. Do not assume a generic trial/developer environment provides all of them. If attendees lack them, either arrange an authorized paired/observer path or explicitly label scheduling incomplete. Do not promise full individual completion from a blank tenant in 105 minutes.

## Dependency decisions {#dependencies}

| Source module | What the fast track requires |
| --- | --- |
| 1 | ZIP import, publication, both CSV imports, Hiring Agent identity |
| 2 | Intake procedure and restricted User Dataverse connection; no saved baseline |
| 3 | Separate Interview Agent, Maker read-only data, connect toggle, publish, narrow delegation description, one useful briefing |
| 5 | One resume, matching skill, application skill, one explicitly confirmed Developer application |
| 6 | That application's actual ID, source reference ZIP, local document-routing rules, one downloadable Word pack |
| 10 | Published specialist, Work IQ, two internal test mailboxes, supervised scheduling rules, one availability search and confirmed booking |

Saved evaluation sets are not runtime dependencies of these useful tasks. The source's Modules 7–9 workflows are not required for internal calendar scheduling. Carry basic read-only, fairness, privacy, and untrusted-content rules into the specialist because we skip Module 4. Configure the final document-excluding delegation description once in Chapter 4 rather than repeating it in Chapter 6.

## Delivery plan {#delivery-plan}

| Session minute | Lab minute | Focus |
| --- | --- | --- |
| 0–10 | — | Scenario, two agents, procedure/tool distinction, real test invitation warning |
| 10–35 | 0–25 | Start solution import immediately, then both CSVs; use import wait for downloads |
| 35–43 | 25–33 | Hiring Agent; pause before first save for identity |
| 43–55 | 33–45 | Copy/paste intake skill and restricted User MCP connection |
| 55–70 | 45–60 | Build/publish/connect specialist and generate one brief |
| 70–90 | 60–80 | One Avery intake, one match, one confirmed Developer application; no Power Apps detours |
| 90–100 | 80–90 | Upload reference ZIP, append routing, generate/open one document |
| 100–115 | 90–105 | Work IQ, scheduling rules, availability, explicit booking and event readback |
| 115–120 | — | Questions, cancel-test-meeting reminder, Agent Academy continuation |

## Recovery plan {#recovery-plan}

| Trigger | Response |
| --- | --- |
| Missing access before session | Resolve with the tenant administrator, or agree an observer/paired path. Do not share passwords. |
| Lab minute 12: import not progressing | Inspect the actual job with a helper; no duplicate imports or dependency stripping. |
| Lab minute 25: foundation not ready | Use a consenting partner's authorized environment or observe. Mark blocked individual tasks incomplete. |
| Lab minute 60: specialist not working | Diagnose publication/connect toggle/Maker data connection. Do not replace real delegation with an ungrounded answer. |
| Lab minute 80: no successful application ID | Fix the failed core operation; the document skill cannot use a made-up application. |
| Lab minute 90: document incomplete | Keep the actual failure visible. Use the bundled example only as an explicitly labeled example, not the attendee's generated result. |
| Scheduling access unavailable / out of time | Demonstrate a controlled setup if available, or explain it without execution. Do not mark the booking task complete or fabricate free/busy. |
| Any write times out | Check whether it committed before retrying; this matters for both applications and real invitations. |

Cut exposition and optional exercises first. Do not cut import success, authentication, required publication, role-specific application confirmation, meeting confirmation, or actual-output checks. No optional test is a hidden requirement for continuing the core.

## Rehearsal and release gate {#rehearsal-and-release-gate}

In-room verification is intentionally minimal. **Facilitator validation is not.** Before promising completion, run the exact fast track once in a fresh representative environment:

1. Confirm all access, mailbox, connection, and publishing prerequisites.
1. Time ZIP/publication/CSV import, both agent builds, and connection setup.
1. Verify the source seed relationships and weights outside the participant path.
1. Exercise the connected briefing, one intake, one match, and one confirmed application.
1. Verify records and no premature writes privately during rehearsal, not via repeated attendee steps.
1. Upload the unchanged reference document ZIP; confirm local skill routing and a valid downloaded document.
1. Configure Work IQ, verify both users' mutual availability, explicitly confirm a test slot, and check event readback.
1. Cancel the specific test meeting and verify the cancellation.
1. Record total hands-on duration including model/tool waits and permission prompts; revise the advertised duration if it exceeds 105 minutes.

**Status:** source-reviewed, not end-to-end tenant-tested or classroom-timed. Screenshots are pinned source images, not new validation evidence.

Use the supplied ESPC deck separately for introduction/closing; its required end slide remains untouched. Say “selected modules and a reference document skill,” not “the complete Operative course.”
