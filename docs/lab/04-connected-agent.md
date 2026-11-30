# 4. Connect the Interview Agent

<div class="timebox">15 minutes · Lab clock 45–60 · Source Module 03</div>

Build a separate interview-preparation specialist, publish it, and connect it to the Hiring Agent. We keep **one useful delegated briefing**, not the source's extra connection/routing tests or evaluation set.

## Create the specialist {#create-specialist}

1. From **Agents**, select **New agent**.

    ![Agent Academy: New Agent command](../public/images/m03-3-1-1-new-agent-button.png)

1. Select **Claude Opus 5.5** under **Model** and name the agent `Interview Agent`.

    ![Agent Academy: Interview Agent name](../public/images/m03-3-1-2-interview-agent-named.png)

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/interview-instructions.txt

    ![Agent Academy: specialist Instructions field; use the workshop text above](../public/images/m03-3-1-3-interview-agent-build.png)

1. Before first save, open **Settings → Agent details** and set:

    | Field | Value |
    | --- | --- |
    | Schema name | `ppa_interviewagent` |
    | Solution | **Operative** |
    | Primary language | **English** |

    ![Agent Academy: specialist identity settings](../public/images/m03-3-1-4-agent-details.png)

1. Close **Settings → Save**. Remove default **Work IQ** if present and save again; we configure its limited sources in Chapter 7.

    ![Agent Academy: Save on the Interview Agent](../public/images/m03-3-1-5-interview-agent-saved.png)

## Give it read-only data access {#read-only-data}

::: warning Maker connection is a real permission boundary
The source experience uses **Maker** for the specialist because delegated agents cannot render the normal User consent card. Its reads run with the maker connection's Dataverse privileges. Use only a controlled workshop identity/environment, do not broadly share this agent, and restrict table/row/column access with your administrator. Three read actions prevent writes, **not access to every readable row**. [Dataverse security](https://learn.microsoft.com/power-platform/admin/wp-security-cds).
:::

1. On **Build → Tools**, select **Add tool**.

    ![Agent Academy: specialist Add tool](../public/images/m03-3-2-1-add-tool-button.png)

1. Filter to **Model Context Protocol (MCP)** and select **Microsoft Dataverse MCP Server**.

    ![Agent Academy: specialist MCP catalog](../public/images/m03-3-2-2-tool-catalog-mcp.png)

1. Select **Add**, choose the workshop Dataverse connection, then open the installed server. Set **Authentication mode** to **Maker**.

    ![Agent Academy: Maker authentication](../public/images/m03-3-2-3-dataverse-mcp-added.png)

1. Turn **Allow all** off. Enable **only Search, Describe, and Read query**; leave every write/schema/file/skill action off. Select **Confirm**.

    ![Agent Academy: specialist restricted to three read actions](../public/images/m03-3-2-4-dataverse-mcp-restricted.png)

1. Under **Knowledge**, remove **Search all websites**.

    ![Agent Academy: remove specialist web knowledge](../public/images/m03-3-2-5-web-knowledge-source.png)

1. Open the more options menu and select **Settings**.

    ![Agent Academy: specialist Settings](../public/images/m03-3-2-6-open-settings.png)

1. Under **AI & behavior → Orchestration**, turn **Allow other agents to connect** on.

    ![Agent Academy: Allow other agents to connect](../public/images/m03-3-2-7-build-43-allow-connect.png)

1. Close **Settings**, select **Save → Publish → Publish agent**, and wait for publication to succeed. Publishing the specialist is required for connection; adding user-facing channels is not.

    ![Agent Academy: publish the Interview Agent](../public/images/m03-3-2-8-interview-agent-published.png)

## Connect and use it once {#connect-and-use}

1. Return to **Agents → Hiring Agent**.

    ![Agent Academy: Hiring Agent in the agent list](../public/images/m03-3-3-1-hiring-agent-selected.png)

1. On **Build**, beside **Connected agents**, select **Add connected agent**.

    ![Agent Academy: Add connected agent](../public/images/m03-3-3-2-connected-agents-add.png)

1. Choose the published **Interview Agent**. If it is unavailable, check publication and the connect toggle.

    ![Agent Academy: published specialist in the picker](../public/images/m03-3-3-3-build-23-add-connected.png)

1. Copy and paste the following as the connection's **Description**,

    <<< @/public/downloads/delegation-description.txt

    This final description already excludes documents, so you do not have to configure it again in Chapter 6.

    ![Agent Academy: delegation description; use the workshop text above](../public/images/m03-3-3-4-build-24-connect-config.png)

1. Select **Connect**, then **Save** on the Hiring Agent.

    ![Agent Academy: connected Interview Agent](../public/images/m03-3-3-5-build-25-connected-added.png)

1. Open the **Hiring Agent's Preview** and select **New chat**.

    ![Agent Academy: Hiring Agent Preview](../public/images/m03-3-4-1-hiring-agent-preview.png)

1. Send this single useful request. Jordan is a supplied fictional profile, not a record to create. Look for the connected **Interview Agent** call and a grounded briefing; skip the extra no-work and local-routing test prompts.

    ```text
    Ask the Interview Agent to prepare me to interview Jordan Example
    (fictitious) for the Power Platform Developer role. For this briefing,
    Jordan has four years of Power Platform experience, PL-400 certification,
    strong Power Apps and Power Automate skills, and weaker stakeholder
    communication. Use the live role's evaluation criteria. Do not create
    records or book anything.
    ```

    ![Agent Academy: connected-agent delegation trace; the source example uses J1004, while your real role number may differ](../public/images/m03-3-4-2-build-44-delegation-trace.png)

**Minimum checkpoint:** one actual specialist call produced an interview briefing grounded in the live criteria. If the reply invents a nonexistent consent button or lacks data, check the specialist's connection/authentication instead of repeatedly prompting.

**[Continue: Intake, match, and apply →](./04-pipeline)**
