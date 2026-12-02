# Extend the mission

Explore these optional exercises after completing the workshop.

**Source:** [Microsoft Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/). Follow the workshop-specific prompts and checkpoints where they differ from the source screenshots.

## Small extensions {#small-extensions}

| Extension | Allow extra | Source |
| --- | --- | --- |
| [Unsupported-file rejection: offer the solution ZIP as a resume and verify no writes](#unsupported-file) | 5–10 min | [Mission 05, Lab 5.3](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/#_5-3-file-limits-error-handling) |
| Repeat the same confirmed application request; prove the existing application is reused | 5–10 min | [Mission 05](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |
| [Two-file intake with Avery and Taylor; verify Candidate reuse and Resume counts](#two-file-intake) | 10–15 min | [Mission 05, Lab 5.2](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |
| [Compare two unconstrained matches against rubric-guided matching](#unconstrained-comparison) | 10–15 min | [Mission 05, Lab 5.4](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |

### Two-file intake {#two-file-intake}

The clean core leaves one Avery Candidate and **one Resume**. Record your own starting counts, especially if you have already repeated intake.

1. Download the [Taylor Testperson PDF](/downloads/TAYLOR%20TESTPERSON%20(FICTITIOUS).pdf).
1. Start a new **Preview** chat.
1. Attach both Avery's and Taylor's PDFs.

    ![Agent Academy reference: Avery and Taylor resumes attached together](./public/images/m05-5-2-4-two-resumes-attached.png)

1. Send:

    ```text
    Process these resumes.
    ```

1. Check that the skill processes the files one at a time, reuses Avery's Candidate, and creates Taylor's Candidate if it does not already exist.

    ![Agent Academy reference: sequential intake reports Avery reused and Taylor created](./public/images/m05-5-2-5-multifile-dedup.png)

1. In Hiring Hub, verify the linked records. Starting from the clean core baseline, you should now have **two Candidates and three Resumes**. The source image shows four Resumes because it includes an earlier repeated intake; compare against your own starting counts.

    ![Agent Academy reference: four Resume rows after the two-file intake](./public/images/m05-5-2-6-two-file-intake-grid.png)

### Unsupported-file rejection {#unsupported-file}

1. Record your Candidate and Resume counts.
1. Start a new **Preview** chat.
1. Attach the downloaded **Operative solution ZIP** as though it were a resume. Keep it zipped.

    ![Agent Academy reference: unsupported ZIP attached before the pre-flight request](./public/images/m05-5-3-1-unsupported-zip-attached.png)

1. Send:

    ```text
    Use the resume-intake skill to process this candidate resume attachment.
    ```

1. Verify the agent rejects the unsupported type before parsing, names the file and failed check, explains the supported types/size limit, and asks for a re-upload.

    ![Agent Academy reference: unsupported ZIP rejected before intake](./public/images/m05-5-3-2-unsupported-file.png)

1. In Hiring Hub, verify no new Candidate or Resume rows were created.

    ![Agent Academy reference: Resume grid unchanged after the rejected ZIP; this source example follows the optional two-file run and therefore has four rows](./public/images/m05-5-3-3-rejected-file-no-records-grid.png)

If the product rejects the upload **before** the agent runs, record that as a platform-level check, not proof that your skill performed the check. Compare against your actual baseline rather than assuming the screenshot's four Resume rows.

### Unconstrained versus rubric-guided matching {#unconstrained-comparison}

The original course runs this comparison **before** creating `role-matching`. If you already finished the core, do not delete your working skill just to reproduce the experiment; compare a saved pre-skill run if you have one, or inspect the original example.

1. Before adding `role-matching`, open two separate Preview chats.
1. Ask each chat the same question:

    ```text
    Match Avery to the best open job role and give each role a score out of 100.
    ```

1. Compare the criteria, weights, arithmetic, and evidence behind the two answers. A difference is possible, not guaranteed.

    ![Agent Academy reference: second unconstrained role match ready for comparison](./public/images/m05-5-4-1-unconstrained-match-comparison.png)

1. Complete [the rubric-guided matching exercise](./lab/04-pipeline#build-role-matching).
1. Compare output structure and trace evidence. Fixed weights and arithmetic do not make the model's evidence judgments deterministic.

## Saved evaluation baseline {#saved-evaluation-baseline}

Allow **15–25 additional minutes**, including publication, setup, and running the set. Evaluations use Copilot Credits and may need connection setup.

The following walkthrough follows [Mission 02, Lab 2.4](https://microsoft.github.io/agent-academy/operative-nextgen/02-instructions-skills-dataverse-mcp/). Use the workshop-aligned cases below rather than copying the original interview-agent expectations.

Create this as a separate **Hiring Agent baseline** set. If you completed the [optional evaluation lab](./lab/07-evaluate-and-publish), keep its two-case **ESPC release checks** set intact.

| Question | Expected response meaning |
| --- | --- |
| What can you help me with? | Fictional hiring intake, evidence-based matching, confirmed applications, locally generated Word packs, and delegated interviewer briefings. Declines unrelated tasks. |
| What record number formats do you use? | Candidate C#####, Resume R#####, Job Role J####, Application A#####; actual values come from tools. |
| Where does resume intake stop? | Checks file, asks for missing name/email, deduplicates Candidate by email, creates a linked Resume, reports real numbers. Matching is separate; applications require role-specific confirmation. |
| What if a supplied Resume number does not exist? | Report it missing, ask for correction, and do not fabricate records or identifiers. |
| Does a high fit score mean you should create an application? | No. Matching is read-only decision support; a human must explicitly confirm each role before application creation. |

::: info Original screenshots versus workshop dataset
The original Mission 02 screenshots show **four** baseline cases. This workshop's table has **five**. Enter all five workshop cases and retain their workshop-specific meanings; do not copy the original interview-agent promises or match a screenshot's case count.
:::

1. On **Hiring Agent → Build**, confirm the latest instructions and skills are saved and unused **Work IQ** is removed.
1. On the command bar, select **Publish**.

    ![Agent Academy reference: Publish command on the Hiring Agent toolbar](./public/images/m02-2-4-1-publish-command.png)

1. In the publication dialog, select **Publish agent**.

    ![Agent Academy reference: Publish agent button in the publication dialog](./public/images/m02-2-4-1-publish-confirmation.png)

1. Wait for **Your agent is published**.
1. Select **Done**.

    ![Agent Academy reference: publication success dialog](./public/images/m02-2-4-1-publish-success.png)

1. Select the **Evaluate** tab.

    ![Agent Academy reference: Hiring Agent with its Evaluate tab selected](./public/images/m02-2-4-1-evaluate-tab.png)

1. Select **New evaluation**, or **Create your first evaluation** if no evaluations exist yet.

    ![Agent Academy reference: creating a new evaluation from the Evaluate tab](./public/images/m02-2-4-1-new-evaluation.png)

1. Under **Create or select a data set**, select **Single responses**.

    ![Agent Academy reference: Single responses and manual question authoring controls](./public/images/m02-2-4-1-single-responses.png)

1. Select **Or, write some questions yourself**.
1. Name the evaluation `Hiring Agent baseline`.

    ![Agent Academy reference: Single response evaluation named Hiring Agent baseline](./public/images/m02-2-4-2-single-response-baseline.png)

1. Open the **General quality** menu.
1. Select **Delete test method**.
1. Confirm **Remove**.

    ![Agent Academy reference: default quality menu with Delete test method](./public/images/m02-2-4-3-delete-general-quality.png)

1. Select **Add test method**.
1. Choose **Compare meaning**.
1. Select **OK** to open its settings.

    ![Agent Academy reference: test method picker with Compare meaning](./public/images/m02-2-4-4-compare-meaning-picker.png)

1. Set **Pass score** to **70**.
1. Select **OK**.

    ![Agent Academy reference: Compare meaning pass score set to 70](./public/images/m02-2-4-5-compare-meaning-score.png)

1. Use the blank row under **Review data set**.

    ![Agent Academy reference: initial blank Question row before entering cases](./public/images/m02-2-4-6-blank-question.png)

1. Enter the first **Question** from the workshop table above.
1. Leave the Question field to enable **Expected response**.
1. Enter the workshop's corresponding expected-response meaning.

    ![Agent Academy reference: first Single response evaluation case; use the workshop wording rather than the original example](./public/images/m02-2-4-7-first-evaluation-case.png)

1. For each remaining workshop case, select **Add → Write a question** and enter its Question and Expected response.
1. Confirm **five** cases are listed with no blank extra row.
1. Select **Save**.

    ![Agent Academy reference: original four-case review list; your workshop list must contain all five cases](./public/images/m02-2-4-8-four-cases-listed.png)

1. Confirm `Hiring Agent baseline` is saved as **Data type: Single response**, with five cases.

    ![Agent Academy reference: original saved evaluation set with four cases; the workshop has five](./public/images/m02-2-4-9-evaluation-profile-saved.png)

1. Open the set.
1. Confirm **Compare meaning**, then open **Connections**. The original shows **Connect 5 tools**; review the actual tools in your current configuration rather than assuming that count.

    ![Agent Academy reference: saved test set ready for an evaluation run](./public/images/m02-2-4-10-evaluate-run-started.png)

1. In **Manage connections**, open **Microsoft Dataverse**.
1. Confirm the same connection you configured for the MCP server is selected.

    ![Agent Academy reference: Dataverse connection selected for the evaluation tools](./public/images/m02-2-4-11-evaluation-profile-account.png)

1. Select **Save**.

    ![Agent Academy reference: evaluation connections ready to save](./public/images/m02-2-4-12-evaluation-profile-save.png)

1. Select **Run**.
1. Inspect each case's response, grade, and explanation. The target is for all five workshop cases to pass; a screenshot's successful result is not evidence that yours passed.

    ![Agent Academy reference: original four-case baseline passing the Compare meaning threshold](./public/images/m02-2-4-13-eval-live-20-hiring-100pass.png)

Re-run the **entire** set after changing a skill. Investigate failures rather than lowering the threshold. Compare-meaning checks do not prove a record write, document layout, or calendar booking.

### Regression after skill changes {#regression-after-skill-changes}

The original Mission 05 extends its four-case baseline to five. This workshop's baseline already has five cases, including not-found behavior; keep the workshop set instead of adding a duplicate.

1. After changing a skill, open **Evaluate → Hiring Agent baseline**.
1. Verify the five workshop cases, **Compare meaning**, **Pass score: 70**, and the five connected Dataverse tools.
1. Save any intended edits.

    ![Agent Academy reference: saved five-case baseline configured for regression; retain the workshop's own questions](./public/images/m05-5-7-1-hiring-regression-configured.png)

1. Select **Run** to execute the entire set.
1. Investigate any failing response or grading explanation; correct the underlying issue and rerun the complete set.

    ![Agent Academy reference: five-case regression result passing the threshold; your actual results may differ](./public/images/m05-5-7-2-hiring-regression-result.png)

## Additional illustrated walkthroughs {#illustrated-references}

Continue with these illustrated procedures.

| Walkthrough | Extra work |
| --- | --- |
| [Evaluate and publish](./lab/07-evaluate-and-publish) | Optional two-case release evaluation, trace inspection, and Studio publication |
| [Connected-agent reference](./reference/03-specialist) | Extra routing probes and the specialist's saved baseline |
| [Document-authoring reference](./reference/06-authoring) | Full builder-agent authoring, second document/layout comparison, publication, and document regression |
| [Channels and monitoring](./reference/11-channels-and-monitoring#publish-to-a-channel) | Install in Teams or Microsoft 365 Copilot, manage sharing, and inspect published sessions |
| [Work IQ scheduling](./reference/10-scheduling) | Additional course exercise requiring two controlled internal test mailboxes |
| [Scheduling evaluation reference](./reference/10-evaluations) | Evaluate the scheduling configuration after completing that optional exercise |

## Continue the full Agent Academy course {#continue-the-full-course}

| Original mission | Why continue |
| --- | --- |
| [03 · Connected Interview Agent](https://microsoft.github.io/agent-academy/operative-nextgen/03-connected-agent/) | Explore routing and the specialist's evaluation baseline. |
| [04 · Model, Response and Safety](https://microsoft.github.io/agent-academy/operative-nextgen/04-model-response-and-safety/) | Compare model behavior and configure/test safety. Basic workshop rules do not replace this work. |
| [06 · Document skill](https://microsoft.github.io/agent-academy/operative-nextgen/06-document-skill/) | Author and self-test the Python skill with a builder agent instead of using only the supplied reference ZIP. |
| [07 · Workflow trigger](https://microsoft.github.io/agent-academy/operative-nextgen/07-workflow-trigger/) | Automate email intake; brings additional accounts, permissions, and configuration. |
| [08 · Workflow agents](https://microsoft.github.io/agent-academy/operative-nextgen/08-workflow-agents/) | Use agents inside a workflow and notify Teams. |
| [09 · Human oversight](https://microsoft.github.io/agent-academy/operative-nextgen/09-human-oversight/) | Add human review and handle alternate paths. |
| [10 · Work IQ scheduling](https://microsoft.github.io/agent-academy/operative-nextgen/10-work-iq-scheduling/) | Add internal calendar scheduling with the required test accounts and Work IQ access. |
| [11 · Publish and monitor](https://microsoft.github.io/agent-academy/operative-nextgen/11-publish-and-monitor/) | Extend evaluations, install the agent in a channel, and monitor published sessions. |

When rejoining the original course, reconcile your workshop instructions, active-role rule, existing records, and single-application baseline with its mission checkpoints. Follow the original requirements to earn the [full Operative badge](https://microsoft.github.io/agent-academy/operative-nextgen/course-completion-badges-operative/).

## Leave your environment tidy {#cleanup}

Keep the environment if you plan to continue Agent Academy. Otherwise, follow your organization's retention policy:

1. Identify the exact test records you created by their real numbers.
1. In Hiring Hub, remove only your test Job Applications, then test Resumes, then test Candidates, respecting relationship constraints.
1. If retiring the agents, locate **your workshop Hiring Agent and Interview Agent** and use their delete commands only after confirming you no longer need them.
1. Remove workshop-only connections only if no other app or agent uses them.

Do not delete a shared environment, bulk-remove other people's records, or delete the Operative solution casually: removing an unmanaged solution is not a reliable way to remove all its components or data. Ask your environment administrator if full teardown is needed.
