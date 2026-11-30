# 2. Create the Hiring Agent

<div class="timebox">8 minutes · Lab clock 25–33 · Source Module 01</div>

Create the orchestrator once. We skip the separate scope/refusal test chats; the agent's first useful tasks later in the lab provide the runtime checks.

Original screenshots show the source course's wording. **Paste the workshop text**, not text transcribed from an image.

## Create and save {#create-and-save}

1. Return to [Copilot Studio new experience](https://copilotstudio.preview.microsoft.com) and confirm the same workshop environment.

    ![Agent Academy: Copilot Studio home in the course environment](../public/images/m01-1-3-1-hiring-agent-home.png)

1. From **Agents**, select **New agent**.

    ![Agent Academy: New agent button](../public/images/m01-1-3-2-new-agent-button.png)

1. Under **Model**, select the source course model **Claude Opus 5.5**, rather than **Auto**. If it is unavailable, ask the facilitator; do not silently change harness or use an untested alternative.

    ![Agent Academy: new agent Build canvas](../public/images/m01-1-3-2-build-01-new-agent.png)

1. Set the name to `Hiring Agent`.

    ![Agent Academy: Hiring Agent name](../public/images/m01-1-3-3-hiring-agent-named.png)

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/agent-instructions.txt

    ![Agent Academy: agent Instructions field; use the workshop block above](../public/images/m01-1-3-4-hiring-agent-instructions.png)

1. **Before saving**, open the more options menu and select **Settings**.

    ![Agent Academy: Settings in the more options menu](../public/images/m01-1-3-5-build-02-more-options.png)

1. In **Agent details**, set the identity below. These values lock on first save.

    | Field | Value |
    | --- | --- |
    | Schema name | `ppa_hiringagent` |
    | Solution | **Operative** |
    | Primary language | **English** |

    ![Agent Academy: schema name and solution settings](../public/images/m01-1-3-6-build-02-settings.png)

1. Close **Settings**, then **Save**. If **Work IQ** was added by default, remove it from this agent's Tools and save again. Scheduling will belong to the Interview Agent.

    ![Agent Academy: Close and Save controls](../public/images/m01-1-3-7-hiring-agent-saved.png)

1. Under **Knowledge**, remove **Search all websites** if present, then **Save**. We want live hiring records, not public job-board answers.

    ![Agent Academy: Search all websites selected for removal](../public/images/m02-2-2-8-web-knowledge-removed.png)

**Minimum checkpoint:** Hiring Agent is saved in **Operative** with the correct schema name. No separate Preview exercise is required here.

**[Continue: Skills and live data →](./03-skills-and-data)**
