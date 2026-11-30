# 4. Intake, match, and apply

<div class="timebox">30 minutes · Lab clock 65–95 · Agent Academy Mission 05, shortened</div>

**Outcome:** one fictional Candidate, one linked Resume, an explainable role ranking, and one explicitly confirmed Job Application.

Screenshots are unchanged Agent Academy examples. Use the workshop's prompts and your actual record numbers. The original application examples show **two** roles; this workshop intentionally confirms **one**.

## Intake one fictional resume {#intake-one-resume}

1. In Hiring Hub, open **Candidates**.
1. Check whether `avery.example@example.com` already exists. In a fresh environment it should not. If rerunning the lab, record your starting counts and expect Candidate reuse.

    ![Agent Academy reference: Hiring Hub Candidates grid with no Avery or Taylor records](../public/images/m05-5-1-1-intake-baseline-grid.png)

1. Check **Resumes** and **Job Applications** for existing Avery rows so you can identify new writes.
1. Download [AVERY EXAMPLE (FICTITIOUS).pdf](/downloads/AVERY%20EXAMPLE%20(FICTITIOUS).pdf).
1. In **Hiring Agent → Preview**, select **New chat**.
1. Select **Attach file** and attach Avery's PDF.

    ![Agent Academy reference: Avery Example resume attached in a clean Preview chat](../public/images/m05-5-1-3-attach-and-send.png)

1. Send:

    ```text
    Here's a candidate's resume - please take it in. Report the Candidate and
    Resume numbers and whether the Candidate was reused or created.
    ```

1. Inspect activity details for the intake skill and Dataverse reads/writes. Review permission prompts before approving them.
1. Record the returned **Candidate number C#####** and **Resume number R#####**.

    ![Agent Academy reference: Hiring Agent reports the linked Candidate and Resume](../public/images/m05-5-1-4-intake-created.png)

1. In Hiring Hub, open **Resumes**.
1. Open the new Resume and verify its title, source email, upload date, summary, and linked Candidate.

    ![Agent Academy reference: Resume rows in Hiring Hub after intake](../public/images/m05-5-1-5-resumes-grid.png)

::: warning Verify before you continue
The agent must stop after intake. It must not create Job Applications merely because a resume was uploaded. If a tool times out, inspect Hiring Hub before retrying: a timed-out write may still have committed.
:::

Record your values locally:

| Value | Your record |
| --- | --- |
| Candidate | `C_____` |
| Resume used for matching/applying | `R_____` |
| Confirmed Job Role, later | `J____` |
| Job Application, later | `A_____` |

Do not paste placeholder numbers unchanged into subsequent prompts.

## Build a read-only role-matching skill {#build-role-matching}

A rubric fixes the **calculation**, not the model's judgment. Each criterion has a live Dataverse weight. The model selects an evidence level, then calculates:

| Level | Factor |
| --- | --- |
| Strong | 1.0 |
| Moderate | 0.6 |
| Weak | 0.3 |
| Missing | 0.0 |

**Criterion points = weight × factor. Role total = sum of criterion points.** With weights 40, 30, 15, 10, 5 and factors 1, 0.6, 1, 0, 1, the result is **40 + 18 + 15 + 0 + 5 = 78**. The structure is repeatable; evidence judgments and scores can still vary.

1. Open **Build → Skills → Add skill**.
1. Select **Create from blank**.
1. Set **Name** to `role-matching`.
1. Copy and paste the following as the **Description**,

    ```text
    Use to score how well a candidate, identified by resume or candidate number,
    fits the active Job Roles, using their live weighted evaluation criteria.
    Read-only: ranks and explains matches; never creates Job Applications.
    ```

    ![Agent Academy reference: creating role-matching with a name and scoped description](../public/images/m05-5-4-2-role-matching-create.png)

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/role-matching.txt

    ![Agent Academy reference: role-matching rubric instructions pasted into the editor; use the workshop procedure above](../public/images/m05-5-4-3-role-matching-instructions.png)

1. Select **Create**.
1. Select **Save**.

    ![Agent Academy reference: saved role-matching skill beside resume-intake](../public/images/m05-5-4-4-role-matching-created.png)

1. In **Preview**, select **New chat**.
1. Replace `R#####` below with your actual Resume number and send:

    ```text
    Use the role-matching skill. Which active job roles best fit the candidate
    on resume R#####? Show the weighted scoring and rank all active roles.
    ```

1. Inspect the activity for **role-matching** and live Dataverse reads of roles and criteria.
1. Check that all **five** active roles are ranked and that the top role has all **five** criteria, weights totaling **100**, evidence, levels, points, and the correct total.

    ![Agent Academy reference: weighted role matching with evidence and ranking](../public/images/m05-5-4-5-rubric-role-match.png)

1. Recalculate one role's total yourself.
1. Confirm no Job Application was created during matching.

If a table is clipped, open **History** and the corresponding **Completed** Preview conversation. Scores need not match a screenshot. Missing criteria, invented weights, or incorrect arithmetic are failures even if the answer sounds convincing.

## Build application-handling with confirmation {#build-application-handling}

1. Open **Build → Skills → Add skill**.
1. Select **Create from blank**.
1. Set **Name** to `application-handling`.
1. Copy and paste the following as the **Description**,

    ```text
    Use to create Job Applications only for roles the user explicitly confirms,
    or list a candidate's applications. Links the Candidate, Resume, and Job
    Role. Does not choose roles or score candidates.
    ```

    ![Agent Academy reference: creating application-handling with a name and description](../public/images/m05-5-5-1-application-handling-create.png)

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/application-handling.txt

    ![Agent Academy reference: application-handling instructions with confirmation and failure safeguards; use the workshop procedure above](../public/images/m05-5-5-2-application-handling-instructions.png)

1. Select **Create**.
1. Select **Save**.
1. Check that all **three skills** appear on the Build canvas.

    ![Agent Academy reference: Hiring Agent with intake, matching, and application-handling skills](../public/images/m05-5-5-3-build-42-three-skills.png)

## Confirm one role and verify the write {#confirm-and-verify}

1. Choose **one** role from your ranking. The recommendation alone is not consent.
1. In **Preview**, select **New chat**.
1. Replace both record placeholders with your real Resume and Job Role numbers and send:

    ```text
    I confirm: create one Job Application using resume R##### for Job Role J####.
    Do not apply to any other roles. Report the saved Application number.
    ```

1. Inspect the activity for an existing-application lookup before any create.
1. Record the returned **A#####** number. It is generated by Dataverse, not supplied by the agent.

    ![Agent Academy reference: creation result for two confirmed applications; your workshop request creates only one](../public/images/m05-5-5-4-build-12-jobapp-result.png)

1. In Hiring Hub, open **Job Applications**.
1. Open the returned row.
1. Verify that Candidate, Resume, and Job Role link to your intended records, with today's application date.

    ![Agent Academy reference: Job Application grid; this source image shows two applications, but the core workshop creates only one](../public/images/m05-5-5-5-job-applications-grid.png)

1. Replace the placeholders and ask:

    ```text
    List the Job Applications for candidate C##### for Job Role J####, with
    their status. Use a candidate-and-role filter. Do not retrieve or mention
    applications for other roles.
    ```

1. Check the returned application number and status against Hiring Hub. A listing must not create another row.

    ![Agent Academy reference: listing Avery's two saved applications; expect only your one confirmed role in the core workshop](../public/images/m05-5-5-6-applications-created.png)

## Exit checkpoint {#exit-checkpoint}

In a clean workshop environment you now have **one Avery Candidate, one linked Resume, and one Job Application** for your confirmed role. On reruns, compare against your recorded starting state instead.

You observed three separate intents: **intake writes Candidate/Resume**, **matching reads only**, and **confirmed application creation writes Job Application**. Proceed to the final two failure/repeatability checks.

**[Continue: Verify and debrief →](./05-verify)**
