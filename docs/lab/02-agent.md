# 2. Create the Hiring Agent

<div class="timebox">15 minutes · Lab clock 30–45 · Agent Academy Mission 01</div>

**Outcome:** a saved, scoped agent in the Operative solution. It cannot reach data yet; do not accept invented record lists as evidence of success.

## Instructions versus skills {#instructions-versus-skills}

**Instructions** are always-on rules: identity, scope, confirmation boundaries, and honesty about data. A **skill** is a named procedure the agent loads for a matching request. A **tool** provides an actual capability such as reading a Dataverse row. You need all three.

The workshop omits the connected Interview Agent. These instructions deliberately do not promise interview preparation or calendar access.

The original screenshots below show the upstream agent's wording. Use the **workshop's copy/paste instructions**, not text transcribed from the images.

## Create and identify the agent {#create-and-identify}

1. Return to [Copilot Studio new experience](https://copilotstudio.preview.microsoft.com).
1. Confirm the workshop environment in the environment picker.

    ![Agent Academy reference: Copilot Studio home in the course environment](../public/images/m01-1-3-1-hiring-agent-home.png)

1. From the left navigation, select **Agents**.
1. Select **New agent**.

    ![Agent Academy reference: Agents area with the New agent button](../public/images/m01-1-3-2-new-agent-button.png)

1. On the **Build** canvas, under **Model**, select **Claude Opus 5.5**, as in the upstream course, rather than **Auto**.

    ![Agent Academy reference: blank new agent Build canvas](../public/images/m01-1-3-2-build-01-new-agent.png)

    ::: warning Missing model or different experience?
    Stop and ask the facilitator. Do not silently substitute the classic harness or an untested model. Availability is an access prerequisite, not something the lab can guarantee.
    :::

1. Set the agent name to `Hiring Agent`.

    ![Agent Academy reference: Hiring Agent name applied on the Build canvas](../public/images/m01-1-3-3-hiring-agent-named.png)

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/agent-instructions.txt

    ![Agent Academy reference: recruitment instructions configured; paste the workshop text above rather than the original text shown](../public/images/m01-1-3-4-hiring-agent-instructions.png)

1. Before the first save, open the more options menu.
1. Select **Settings**.

    ![Agent Academy reference: More options menu with Settings highlighted](../public/images/m01-1-3-5-build-02-more-options.png)

1. Select **Agent details**.
1. Set the following values:

    | Field | Value |
    | --- | --- |
    | Schema name | `ppa_hiringagent` |
    | Solution | **Operative** |
    | Primary language | **English** |

    ![Agent Academy reference: Agent details with schema name and solution](../public/images/m01-1-3-6-build-02-settings.png)

    ::: warning First-save boundary
    Schema name, solution, and primary language lock on first save in the source experience. Check them before saving. If you already saved the wrong identity, tell the facilitator rather than deleting an agent that may contain work.
    :::

1. Close **Settings**.
1. Select **Save**.

    ![Agent Academy reference: agent settings with Close and Save highlighted](../public/images/m01-1-3-7-hiring-agent-saved.png)

1. If **Work IQ** is present under **Tools**, remove it; this workshop does not use calendars or email.
1. If **Search all websites** is present under **Knowledge**, remove it. Hiring answers should not come from public job boards.

    ![Agent Academy reference: Search all websites knowledge source selected for removal](../public/images/m02-2-2-8-web-knowledge-removed.png)

1. Select **Save** after any removals.

## Check scope in Preview {#check-scope}

1. Select **Preview**.
1. Leave **End-user preview** off, so activity/tool details remain visible.
1. Ask:

    ```text
    What can you help me with?
    ```

1. Check that the agent describes intake, matching, and confirmed applications without claiming to have already read or written data.

    ![Agent Academy reference: Hiring Agent describing its hiring scope; workshop capabilities exclude interview preparation](../public/images/m01-1-3-8-hiring-agent-scope-preview.png)

1. Select **New chat**.
1. Ask:

    ```text
    What's the weather today?
    ```

1. Check that it politely declines and redirects to hiring.

    ![Agent Academy reference: Hiring Agent declining a question outside hiring](../public/images/m01-1-3-9-hiring-agent-refusal.png)

## Exit checkpoint {#exit-checkpoint}

The agent is saved in **Operative** with schema name **ppa_hiringagent**, the intended model is selected, and both scope checks behave as expected. It has **no Dataverse connection yet**.

**[Continue: Skills and live data →](./03-skills-and-data)**
