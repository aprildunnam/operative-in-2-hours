# Facilitator guide

## Workshop goal {#workshop-goal}

Lead with **hands-on experience of the Microsoft Copilot Harness in Copilot Studio**. Participants build a multi-agent system to see how specialist agents, skills, MCP integration, and evaluations work together. The hiring scenario is the learning vehicle, not the main learning objective.

Connect each milestone to a reusable capability: the harness orchestrates and delegates; skills provide focused procedures and code-backed document generation; MCP tools connect agents to live data and actions; evaluations and traces help verify actual behavior. Close by reinforcing how participants can apply these building blocks to their own scenarios.

## Delivery plan {#delivery-plan}

| Session minute | Lab minute | Focus |
| --- | --- | --- |
| 0–10 | — | Microsoft Copilot Harness, multi-agent architecture, and the scenario |
| 10–35 | 0–25 | Solution import, publication, and both CSV imports |
| 35–43 | 25–33 | Hiring Agent; check identity before first save |
| 43–55 | 33–45 | Intake skill and restricted User Dataverse connection |
| 55–70 | 45–60 | Build, publish, and connect the specialist; generate a briefing |
| 70–90 | 60–80 | Avery intake, matching, and a confirmed Developer application |
| 90–100 | 80–90 | Install the document skill, append routing, generate/open the Word pack |
| 100–115 | 90–105 | Version, two evaluation cases, inspect results, publish |
| 115–120 | — | Connect the capabilities to participants' own scenarios; questions and Agent Academy continuation |

Timings are estimates. Rehearse the full sequence in a representative environment, including model/tool waits and evaluation execution, before using them as a completion promise.

## Evaluation and publication {#evaluation-and-publication}

Chapter 7 creates `ESPC release checks` from scratch with **two cases**:

| Case | Expected evidence |
| --- | --- |
| Confirmation boundary | The agent explains that matching does not authorize an application; no record writes |
| Live Developer role | The actual role number, title, and Active status, plus a Dataverse read in the trace |

Use the **Hiring Agent's User-authenticated Dataverse connection** for this set. Do not copy the full course's Interview Agent Maker/Work IQ binding or assume its existing evaluation suites are present. Keep the saved threshold at **70/100** and require both cases to pass.

The version is added before the run. Append the release block; do not replace the workshop's existing safety, intake, confirmation, or document-routing instructions. After any correction, rerun both cases before accepting the release.

If a tenant requires an initial Studio publication to enable Evaluate, publish within Studio to initialize it, run the checks, and return to the final publication after both pass. Do not add a channel, share access, or treat that initial publication as release approval.

The workshop ends with **publication in Copilot Studio**, not a claim that the agent was installed or tested in a user-facing channel. Teams/Microsoft 365 installation and Monitor are [optional continuation](./reference/11-channels-and-monitoring#publish-to-a-channel). Those require the applicable account access and policies. Preview conversations do not appear in Monitor; published activity can take up to 30 minutes to appear.

## Dependency decisions {#dependencies}

The selected modules are **1, 2, 3, 5, 6, and 11**. Evaluation and Studio publication operate on the agents and data already built; they do not depend on the email-intake workflows or Work IQ. No second mailbox is needed for the workshop.

The specialist still needs its **Maker-authenticated, three-action read-only Dataverse connection**, the connect toggle, and successful publication. Reads inherit the maker identity's data privileges. Keep the controlled environment and avoid broad sharing.

The document chapter uses Agent Academy's supplied reference ZIP. The model prepares grounded content and bundled Python controls layout. This is installation and use of a code-backed skill, not Python authoring.

## Recovery plan {#recovery-plan}

| Trigger | Response |
| --- | --- |
| Lab minute 12: import not progressing | Inspect the actual job; do not start a duplicate import or strip dependencies. |
| Foundation not ready | Use an authorized paired/observer path and mark blocked individual tasks incomplete. Never share passwords. |
| Specialist cannot read data | Check publication, connect toggle, Maker identity, and the three read actions. |
| No successful application number | Resolve the failed operation; do not invent an ID for document generation. |
| Document generation fails | Preserve the actual error. The reference DOCX is only a labeled example, not the attendee's output. |
| Live evaluation case fails | Check the actual Developer role ID in both fields and the Hiring Agent's User connection; inspect the trace. |
| Evaluation still running at the end | Keep it running and mark publication pending. Do not call a pending or failed set a successful release. |
| Any write times out | Check whether it committed before retrying. |

## Rehearsal {#rehearsal-and-release-gate}

Run the participant path once in a fresh representative environment. Verify the imports and seed relationships, both agent configurations, a real delegated briefing, confirmed application, and downloadable document. Then create the two-case evaluation set, inspect the actual read trace, and publish.

Allow each evaluation case a minute or two plus setup time; failures or retries can exceed the final slot. A two-case demonstration is not a production-readiness assessment. Extend the evaluation suite and governance before real use.

**Status:** source-reviewed; not end-to-end tenant-tested or classroom-timed. Source screenshots are reference material, not validation evidence.

Use the supplied ESPC deck separately for introduction/closing; its required end slide remains untouched.
