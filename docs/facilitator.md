# Facilitator guide

## Recommendation and scope {#recommendation}

Use selected **Missions 01, 02, and 05 only**. Their published times total **155 minutes** (45 + 50 + 60), before the conference introduction and questions. A 105-minute adaptation is plausible for prepared makers using copy/paste procedures, but **has not been timed in a live classroom**.

Mission 05's listed dependencies are the Hiring Agent, intake skill, Dataverse MCP, loaded data, Hiring Hub, and sample resumes. It does **not** require the connected Interview Agent in Mission 03 or the model/safety exercises in Mission 04. We therefore omit them without a hidden prebuilt specialist. We retain least-privilege actions and confirmation boundaries, while making clear that these do not replace the full safety mission.

Do not add another complete module. If attendees finish early, use an extra failure check or read-only evaluation case from [extensions](./extensions). Connected agents, document generation, workflows, and scheduling introduce too much additional state or setup for the protected core.

## What is and is not pre-provisioned {#provisioning-boundary}

**Not pre-provisioned:** solution, tables/app, sample rows, Hiring Agent, skills, or MCP connection. Attendees import/create all of these in the lab.

**Required before arrival:** a working tenant, Dataverse environment, suitable licenses and security roles, preview/harness and course-model access, MCP enabled/allowed, and credits. Send the [prerequisite checklist](./index#before-you-arrive) beforehand. Downloads may be completed in advance; imports are part of the session.

If “no pre-provisioning” also means attendees arrive without any tenant/environment/access, the complete hands-on outcome cannot be promised in 105 minutes. Use a longer session, paired participation, or explicitly label a facilitator demonstration. Do not call an observer path an individual completed lab.

## Two-hour delivery plan {#delivery-plan}

| Session minute | Lab minute | Facilitation |
| --- | --- | --- |
| 0–10 | — | Explain the fictional scenario and the instructions → skill → tool → Dataverse architecture; confirm access. |
| 10–40 | 0–30 | Start imports promptly. Use the wait for downloads and mapping explanation. Confirm 5 roles / 25 criteria. |
| 40–55 | 30–45 | Create agent. Pause before first save so everyone checks identity/solution. |
| 55–75 | 45–65 | Add intake procedure and restricted MCP. Everyone must prove a live read. |
| 75–85 | 65–75 | Intake Avery and verify Candidate/Resume in Hiring Hub. |
| 85–95 | 75–85 | Add role-matching; inspect evidence and recalculate one role total. |
| 95–105 | 85–95 | Add application-handling; confirm one role and verify the actual linked row. |
| 105–115 | 95–105 | Repeat intake, run the not-found check, and debrief. |
| 115–120 | — | Questions and point back to Agent Academy. |

Skill authoring is **copy/paste and inspect**, not a free-form writing exercise. Keep the distinction between descriptions (routing) and instructions (procedure) visible. Model responses may take time; avoid long unplanned debates during calls.

## Recovery plan {#recovery-plan}

| Checkpoint / trigger | Response |
| --- | --- |
| Before session: missing license, environment, model, or preview access | Resolve with tenant administrator in advance. If unresolved, arrange pairing/observer participation; no shared passwords. |
| Lab minute 15: import still running/failed | Inspect the actual job with a helper. Continue explaining schema/mapping while it runs, but do not claim readiness or start duplicate imports. |
| Lab minute 30: foundation incomplete | Pair with a willing attendee in their own environment, with permission, or observe the facilitator. The blocked attendee cannot truthfully complete live data steps alone. |
| Lab minute 65: MCP read fails | Diagnose environment, identity, actions, and permissions. Do not skip live-read proof and proceed to writes. |
| Lab minute 85: matching not done | Protect one confirmed application and row verification if feasible. Drop extra explanation/demonstrations first, not authentication or confirmation safeguards. |
| Lab minute 95: end-to-end core incomplete | Use the final ten minutes for the missing core step. Mark deduplication/not-found checks as unfinished take-home work, not passed. |
| Credits exhausted or service outage | Stop retries. Demonstrate using verified existing rows/trace if available, or explain the expected outcome and label it unexecuted. |

These are contingency paths, **not additional successful core paths**. Track unfinished checkpoints so participants know what remains.

## Rehearsal and release gate {#rehearsal-and-release-gate}

Before marketing this as reliably finishable, run it once in a **fresh, representative attendee environment** and record actual timings:

1. Verify preview/harness, exact available model, license, credits, role, and MCP policy.
1. Import the bundled unchanged ZIP and publish it. Measure the wait.
1. Import the roles, then criteria; verify every role's lookup links and total weight.
1. Create a new agent with the supplied instructions and locked identity.
1. Create all three skills using the supplied descriptions and procedures.
1. Configure the five-action, user-authenticated MCP server.
1. Run each core prompt in the stated fresh-chat sequence.
1. Verify physical rows, relationships, and IDs; verify no premature applications.
1. Check all five active roles are scored independently of the sample's fixed close dates.
1. Repeat intake and execute the verified-absent Resume test.
1. Measure total hands-on duration including authentication, permission prompts, and import waits.
1. Confirm room instructions, fallback pairing, network/download access, and cleanup policy.

**Release status:** source-reviewed adaptation; not an end-to-end tenant-tested or classroom-timed lab. Reference screenshots come from the pinned Agent Academy source and are labeled as such. Replace/add screenshots only from a properly authorized rehearsal with tenant/personal details removed.

## Presenter notes {#presenter-notes}

Use the supplied ESPC deck separately for the intro and closing; this repository does not replace or alter its required closing slide.

Opening message: “This is a focused ESPC adaptation of Microsoft Agent Academy. Today we build the intake-to-application slice ourselves, including the import. The complete course is where you continue.”

Closing message: “You built one slice, not a production hiring system. Continue Agent Academy for specialist agents, safety, oversight, evaluations, workflows, and monitoring.”

Do not imply that a rubric removes bias, that a single successful prompt proves reliability, or that a scope instruction is a security boundary.
