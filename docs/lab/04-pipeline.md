# 5. Intake, match, and apply

<div class="timebox">20 minutes · Lab clock 60–80 · Source Module 05</div>

Process Avery's resume, compare it with the live role criteria, and create a confirmed application.

The original screenshots sometimes show two applications. This workshop creates **one**; follow the prompts and actual returned IDs, not screenshot values.

## Intake Avery {#intake-one-resume}

1. Download [Avery's fictional resume](/downloads/AVERY%20EXAMPLE%20(FICTITIOUS).pdf). In **Hiring Agent → Preview → New chat**, attach the PDF.

    ![Agent Academy: Avery's resume attached in Preview](../public/images/m05-5-1-3-attach-and-send.png)

1. Send the prompt below. Review any permission request. Keep the returned **Candidate C#####** and **Resume R#####** numbers for later steps.

    ```text
    Here's a candidate's resume - please take it in. Report the Candidate and
    Resume numbers and whether the Candidate was reused or created.
    ```

    ![Agent Academy: linked Candidate and Resume reported in Preview](../public/images/m05-5-1-4-intake-created.png)

**Check:** the actual tool operation succeeded and returned real record IDs. If a call fails or times out, stop and inspect the operation before retrying a write. Do not invent IDs or assume a timeout means nothing was saved.

## Add matching and use it once {#build-role-matching}

1. On **Build → Skills → Add skill → Create from blank**, set **Name** to `role-matching` and **Description** to:

    ```text
    Use to score how well a candidate, identified by resume or candidate number,
    fits the active Job Roles using their live weighted evaluation criteria.
    Read-only: ranks and explains matches; never creates Job Applications.
    ```

    ![Agent Academy: role-matching name and description](../public/images/m05-5-4-2-role-matching-create.png)

1. Copy and paste the following as the skill's **Instructions** ([download text](/downloads/role-matching.txt)):

    <<< @/public/downloads/role-matching.txt

    ![Agent Academy: role-matching instructions; paste the workshop text above](../public/images/m05-5-4-3-role-matching-instructions.png)

1. Select **Create**, then **Save**.

    ![Agent Academy: saved role-matching skill](../public/images/m05-5-4-4-role-matching-created.png)

1. In **Preview → New chat**, replace `R#####` with your actual Resume number and send:

    ```text
    Use the role-matching skill. Which active job roles best fit the candidate
    on resume R#####? Show the weighted scoring and rank all active roles.
    ```

    The rubric uses **Strong 1.0, Moderate 0.6, Weak 0.3, Missing 0.0**. Each criterion contributes **weight × factor**. The output should explain the evidence and rank the five live roles; evidence judgments can vary.

    ![Agent Academy: weighted matching and ranked recommendation](../public/images/m05-5-4-5-rubric-role-match.png)

## Add application handling and confirm one role {#build-application-handling}

1. On **Build → Skills → Add skill → Create from blank**, set **Name** to `application-handling` and **Description** to:

    ```text
    Use to create Job Applications only for roles the user explicitly confirms,
    or list a candidate's applications. Links the Candidate, Resume, and Job
    Role. Does not choose roles or score candidates.
    ```

    ![Agent Academy: application-handling name and description](../public/images/m05-5-5-1-application-handling-create.png)

1. Copy and paste the following as the skill's **Instructions** ([download text](/downloads/application-handling.txt)):

    <<< @/public/downloads/application-handling.txt

    ![Agent Academy: application-handling instructions; paste the workshop text above](../public/images/m05-5-5-2-application-handling-instructions.png)

1. Select **Create → Save**. The Hiring Agent now has all three focused skills.

    ![Agent Academy: intake, matching, and application-handling skills](../public/images/m05-5-5-3-build-42-three-skills.png)

1. In **Preview → New chat**, replace `R#####` with your real Resume number and send this explicit confirmation. Keep the actual **Application A#####** and **Developer Job Role J####** numbers returned by the successful operation.

    ```text
    I confirm: create one Job Application using resume R##### for the
    Power Platform Developer role. Do not apply to any other roles.
    Report the saved Application number and linked Candidate, Resume, and
    Job Role numbers.
    ```

    ![Agent Academy: confirmed application result; the original creates two, while this workshop creates one](../public/images/m05-5-5-4-build-12-jobapp-result.png)

**Checkpoint:** you have the actual **A#####** for Avery's Developer application and its **J####** role number. Keep these for the optional document-generation and evaluation labs.

## Workshop complete {#workshop-complete}

You got hands-on with the **Microsoft Copilot Harness**, built a **multi-agent system**, and extended it with **skills and MCP integration** to work with live data and create a confirmed application.

If you have time, try either optional lab now or return after the workshop. Document generation is not required for evaluation and publishing.

To finish the whole course beyond this workshop, continue at [aka.ms/agent-academy/operative-nextgen](https://aka.ms/agent-academy/operative-nextgen).

<div class="lab-actions">

[Optional: Generate the interview-prep document →](./06-document)

[Optional: Evaluate and publish →](./07-evaluate-and-publish)

</div>
