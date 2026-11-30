# 5. Verify and debrief

<div class="timebox">10 minutes · Lab clock 95–105 · Selected Mission 05 checks</div>

**Outcome:** evidence that repeated intake reuses the Candidate and an unknown identifier does not produce a fabricated application.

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

**You completed the shortened ESPC workshop—not the full Agent Academy Operative course.**

Continue with [extensions and the original course](../extensions). The full course adds connected specialists, safety controls, Python document skills, workflows, human review, scheduling, publishing, and monitoring.

## Leave your environment tidy {#cleanup}

Keep the environment if you plan to continue Agent Academy. Otherwise, follow your organization's retention policy:

1. Identify the exact test records you created by their real numbers.
1. In Hiring Hub, remove only your test Job Applications, then test Resumes, then test Candidates, respecting relationship constraints.
1. If retiring the agent, locate **your workshop Hiring Agent** and use its delete command only after confirming you no longer need it.
1. Remove workshop-only connections only if no other app or agent uses them.

Do not delete a shared environment, bulk-remove other people's records, or delete the Operative solution casually: removing an unmanaged solution is not a reliable way to remove all its components or data. Ask your environment administrator if full teardown is needed.
