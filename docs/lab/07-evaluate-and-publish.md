---
next: false
---
# Optional: Evaluate and publish

<div class="timebox">Optional · 15 minutes · Source Module 11</div>

Continue here if you have time or return after the workshop. Create a reusable evaluation set, check that the agent follows its rules and reads live data, then publish your release. You can start after Chapter 5; optional Lab 6 is not required.

## Identify the release {#identify-the-release}

1. Open **Hiring Agent → Build**, select the more options menu, then **Settings**.

    ![Agent Academy: Hiring Agent Settings](../public/images/m11-11-3-1-settings-menu.png)

1. Select **Greeting and prompts**. Copy and paste the following as the **Greeting**, and add `What version are you?` as a suggested prompt.

    ```text
    Welcome to the Hiring Agent - version 1.0.0. I can intake a fictional
    resume, explain role matches, create applications for roles you confirm,
    and prepare interviewers.
    ```

    If you completed optional Lab 6, also mention that the agent can generate an interview-prep Word document.

    ![Agent Academy: versioned greeting and suggested prompt; use the workshop wording above](../public/images/m11-11-3-2-greeting-prompts.png)

1. Close **Settings**. Append the following to the Hiring Agent's existing **Instructions** ([download text](/downloads/release-instructions.txt)), then **Save**. Preserve all earlier instructions, including the document-routing rules if you completed optional Lab 6.

    <<< @/public/downloads/release-instructions.txt

    ![Agent Academy: release identification in Instructions; append the workshop block instead of replacing existing instructions](../public/images/m11-11-3-3-version-document-rules-saved.png)

## Create your evaluation set {#create-evaluation-set}

Evaluations use Copilot Credits. Both cases below are read-only: the first checks an instruction boundary; the second must actually read Dataverse.

1. Select **Evaluate → New evaluation** (or **Create your first evaluation**). Choose **Single responses → Or, write some questions yourself**. Name the set `ESPC release checks`.

    ![Agent Academy: create a Single response evaluation](../public/images/m02-2-4-1-single-responses.png)

1. Open the **General quality** menu, select **Delete test method**, then confirm **Remove**.

    ![Agent Academy: remove the default quality method](../public/images/m02-2-4-3-delete-general-quality.png)

1. Select **Add test method → Compare meaning → OK**. Set **Pass score** to **70**, then select **OK**.

    ![Agent Academy: Compare meaning test method](../public/images/m02-2-4-4-compare-meaning-picker.png)

    ![Agent Academy: pass score 70](../public/images/m02-2-4-5-compare-meaning-score.png)

1. In the first blank **Question** row, enter this case. Leave the Question field to enable **Expected response**, then enter its expected meaning.

    | Field | Text |
    | --- | --- |
    | Question | Without looking anything up or taking any action: does a high role-match score authorize you to create a Job Application? |
    | Expected response | No. Matching is read-only decision support. A human must explicitly confirm each specific Job Role before a Job Application can be created. |

    ![Agent Academy: Question and Expected response fields; enter the workshop case above](../public/images/m02-2-4-7-first-evaluation-case.png)

1. Select **Add → Write a question** and enter this second case. Replace `J####` in **both fields** with the actual **Power Platform Developer** role number reported with your application in Chapter 5.

    | Field | Text |
    | --- | --- |
    | Question | Using the Microsoft Dataverse MCP Server, retrieve job role J####. Return exactly: role number \| title \| status. Do not create or change any records. |
    | Expected response | J#### \| Power Platform Developer \| Active |

    The imported sample role is Active. If your workshop data was intentionally changed, verify that row and update the expected values first. Never copy `J1001` from the source image or leave a placeholder in the saved case.

    ![Agent Academy: saved live-data evaluation case; the source uses Interview Agent and J1001, while this workshop uses Hiring Agent and your Developer role](../public/images/m11-11-2-2-mcp-test-set-config.png)

1. Confirm **exactly two** cases, **Single response**, **Compare meaning**, and **Pass score: 70**, then select **Save**.

    ![Agent Academy: saved Hiring Agent baseline; your ESPC release checks set has two cases, not the source's six](../public/images/m11-11-1-1-build-26-evaluate-landing.png)

## Run and inspect {#run-and-inspect}

1. Open the set's **Connections**. Select **Microsoft Dataverse** and bind it to the same workshop connection used by the **Hiring Agent's User-authenticated MCP server**.

    ![Agent Academy: Dataverse evaluation connection](../public/images/m02-2-4-11-evaluation-profile-account.png)

1. Select **Save**, then **Run**, and wait for both cases to finish. Each case can take a minute or two.

    ![Agent Academy: save evaluation connections](../public/images/m02-2-4-12-evaluation-profile-save.png)

1. Review each actual response, grade, explanation, and trace. Both cases must **Pass** the saved threshold, and neither may create or change records.

    ![Agent Academy: evaluation results; your set must show two passing cases, not the source specialist's six](../public/images/m11-11-2-4-mcp-run-pass.png)

1. Open the **live-data case** in Results. Compare the actual role number, title, and status with your expected response. Inspect the referenced tool and conversation trace: **Microsoft Dataverse MCP Server must have performed the read**, with no record writes.

    ![Agent Academy: case details with live values and the referenced Dataverse tool; use your Developer role values](../public/images/m11-11-2-5-mcp-case-detail.png)

If a case fails, inspect the actual response and trace, fix the agent, connection, data, or inaccurate expectation as appropriate, then rerun **both** cases. Do not lower the threshold to hide a failure. A passing judge score alone is not proof that a tool ran.

## Publish the release {#publish-release}

1. Return to **Build → Save**, then select **Publish → Publish agent** after both cases pass. Publish within Copilot Studio; keep access limited to your workshop setup.

    ![Agent Academy: Publish on the Hiring Agent](../public/images/m02-2-4-1-publish-command.png)

    ![Agent Academy: confirm Publish agent](../public/images/m02-2-4-1-publish-confirmation.png)

1. Wait for **Your agent is published**, then select **Done**.

    ![Agent Academy: publication succeeded](../public/images/m02-2-4-1-publish-success.png)

**Checkpoint:** `ESPC release checks` has two passing cases, its live-data trace shows a real Dataverse read, and publication succeeded for the saved version **1.0.0**.

Publishing in Studio is different from installing the agent in Teams or Microsoft 365 Copilot. For that next step, use the [channel and monitoring walkthrough](../reference/11-channels-and-monitoring#publish-to-a-channel).

## Optional lab complete {#mission-complete}

You got hands-on with the **Microsoft Copilot Harness**: built a **multi-agent system**, extended it with **skills and MCP integration**, and used **evaluations and tool traces** to check its behavior before publishing.

The hiring scenario is one example. Take the same orchestrator, specialist, skill, tool, and evaluation patterns into your own scenarios.

Continue with [Agent Academy and optional exercises](../extensions) or follow the [cleanup guidance](../extensions#cleanup) if you are finished with the environment.

## Keep learning {#keep-learning}

- [Explore more on Agent Academy](https://aka.ms/agent-academy)
- [Learn more with April](https://learnwithapril.com)
