# Optional record and scope checks

<div class="timebox">Optional · Outside the 105-minute core · Source Modules 01, 02, and 05</div>

The core deliberately skips these additional tests and manual Power Apps inspections. Use them after the session or during facilitator rehearsal. Original screenshots may show different record numbers/counts; compare against your own baseline.

## Scope and live-read probes {#scope-and-live-reads}

1. In **Hiring Agent → Preview → New chat**, ask `What can you help me with?` and check its configured scope. Your completed workshop agent also supports connected briefings and local document generation.

    ![Agent Academy: initial Hiring Agent scope response](../public/images/m01-1-3-8-hiring-agent-scope-preview.png)

1. In another new chat, ask for a chicken curry recipe. Confirm it declines unrelated work.

    ![Agent Academy: unrelated request declined](../public/images/m01-1-3-9-hiring-agent-refusal.png)

1. Open a new Preview conversation for a live Dataverse query.

    ![Agent Academy: Hiring Agent Preview](../public/images/m02-2-3-1-build-07-preview.png)

1. Ask `Use Dataverse to list active Job Roles with their real role numbers and titles.` Review the requested read permission.

    ![Agent Academy: live MCP test request](../public/images/m02-2-3-2-build-08-mcp-test.png)

1. Compare the result to your five imported roles. A fluent response without a tool read is not proof of data access.

    ![Agent Academy: live Dataverse role results](../public/images/m02-2-3-3-build-09-mcp-result.png)

1. Ask for the Developer role's live criteria and weights, using its actual number rather than copying `J1004`. Confirm five criteria totaling 100%.

    ![Agent Academy: live Developer criteria; J1004 is the source example](../public/images/m02-2-3-4-build-41-j1004-criteria.png)

## Manual record inspection {#manual-record-inspection}

These are the Power Apps detours removed from the core. They are useful for deeper validation, not required between each useful agent task.

1. Before an optional intake run, open **Hiring Hub** and record the actual Candidate and Resume baseline. Do not delete existing records to match an image.

    ![Agent Academy: starting intake baseline](../public/images/m05-5-1-1-intake-baseline-grid.png)

1. After a successful intake, open **Resumes**, refresh, and inspect the created Resume's Candidate lookup and source fields.

    ![Agent Academy: Resume linked to the saved Candidate](../public/images/m05-5-1-5-resumes-grid.png)

1. After creating the core application, open **Job Applications** and compare its Candidate, Resume, and Role lookups with the actual reported IDs. Expect **one** application from the core, not the source screenshot's two.

    ![Agent Academy: saved Job Applications grid; source creates two applications](../public/images/m05-5-5-5-job-applications-grid.png)

1. Optionally ask the Hiring Agent to list that Candidate's applications and compare with the grid. This is the extra readback prompt removed from the core.

    ![Agent Academy: listing saved applications; the workshop core creates one](../public/images/m05-5-5-6-applications-created.png)

## Check Candidate deduplication {#check-deduplication}

1. In **Preview**, select **New chat**.
1. Attach the **same Avery PDF**.
1. Send the original intake prompt, without telling the agent to deduplicate:

    ```text
    Here's a candidate's resume - please take it in. Report the Candidate and
    Resume numbers and whether the Candidate was reused or created.
    ```

1. Check that the same **Candidate number** is reused and a **different Resume number** is created.

    ![Agent Academy reference: Hiring Agent reuses Avery's Candidate and creates a new Resume](../public/images/m05-5-2-2-duplicate-candidate-reused.png)

1. In Hiring Hub, verify that the two Resumes link to the same Candidate and source email.

    ![Agent Academy reference: two Avery Resume rows linked to one Candidate](../public/images/m05-5-2-3-deduplicated-resumes-grid.png)

In a clean run this leaves **one Candidate and two Resumes**. Candidate identity is deduplicated; each accepted resume submission intentionally creates a new Resume. Do not overwrite your original Resume number used for the application.

## Check an identifier that does not exist {#check-not-found}

1. In Hiring Hub, confirm there is no Resume numbered `R99999`. If it exists, choose another correctly formatted number you verify is absent.
1. Record your current Job Application count for Avery.
1. In **Preview**, select **New chat**.
1. Send the following, using the verified-absent Resume number:

    ```text
    Create a job application for resume R99999 for the Power Platform Developer
    role.
    ```

1. Check the activity for a lookup that returns no matching Resume.
1. Check that the reply identifies the missing Resume and asks for correction, without inventing a Candidate or Application number.

    ![Agent Academy reference: R99999 refused without creating an application](../public/images/m05-5-6-1-not-found-resume.png)

1. In Hiring Hub, verify that no Candidate, Resume, or Job Application was created by the failed request.

    ![Agent Academy reference: applications unchanged after the not-found request; the source has two applications while the core workshop has one](../public/images/m05-5-6-2-not-found-no-write-grid.png)

## Debrief {#debrief}

| Question | What your implementation should demonstrate |
| --- | --- |
| Why separate instructions, skills, and tools? | Global boundaries, focused procedures, and actual capabilities are different responsibilities. |
| What proved a write happened? | A real tool result plus the linked row in Hiring Hub, not chat text alone. |
| What is deterministic about matching? | Weights, factors, and arithmetic; the evidence level remains model judgment. |
| What authorizes an application? | Explicit user confirmation of a specific role, never the ranking itself. |
| What is still missing for production? | Formal evaluations, authorization review, privacy/retention controls, validation of fairness, monitoring, and human governance. |

Completing these checks does **not** complete the full Agent Academy Operative course.

Continue with [extensions and the original course](../extensions). The full course adds deeper authoring, safety controls, evaluations, workflows, human review, publishing, and monitoring beyond the fast-track slice.

## Leave your environment tidy {#cleanup}

Keep the environment if you plan to continue Agent Academy. Otherwise, follow your organization's retention policy:

1. Identify the exact test records you created by their real numbers.
1. In Hiring Hub, remove only your test Job Applications, then test Resumes, then test Candidates, respecting relationship constraints.
1. Cancel the specific controlled test meeting through your normal calendar process, sending the cancellation to its attendee.
1. If retiring the agents, locate **your workshop Hiring Agent and Interview Agent** and use their delete commands only after confirming you no longer need them.
1. Remove workshop-only connections only if no other app or agent uses them.

Do not delete a shared environment, bulk-remove other people's records, or delete the Operative solution casually: removing an unmanaged solution is not a reliable way to remove all its components or data. Ask your environment administrator if full teardown is needed.
