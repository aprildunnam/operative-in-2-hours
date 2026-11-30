# 3. Skills and live data

<div class="timebox">20 minutes · Lab clock 45–65 · Agent Academy Mission 02, shortened</div>

**Outcome:** one intake skill and a restricted, user-authenticated Dataverse MCP connection. A live read proves the data path works.

## Give the agent a procedure {#give-it-a-procedure}

The **description** routes requests to a skill; its **instructions** define the procedure. Intake should not also decide which jobs to apply for. We keep intake, matching, and application creation as three separate skills with distinct boundaries.

The procedures are supplied for copy/paste, not line-by-line typing. Read the stop conditions before saving.

## Create resume-intake from blank {#create-resume-intake}

1. On **Hiring Agent → Build**, beside **Skills**, select **Add skill**.
1. Select **Create from blank**.
1. Set **Name** to:

    ```text
    resume-intake
    ```

1. Copy and paste the following as the **Description**,

    ```text
    Use whenever a candidate resume is provided in chat. Checks the file,
    reads the resume, creates or reuses the Candidate, and creates a new linked
    Resume record in Dataverse. Does not match roles or create Job Applications.
    ```

1. Copy and paste the following as the **Instructions**,

    <<< @/public/downloads/resume-intake.txt

    ![Agent Academy reference: Create from blank with Name, Description and Instructions fields](../public/images/m02-2-1-5-build-16-skill-blank.png)

1. Select **Create**.
1. Select **Save** on the agent.

Before moving on, find these rules in the procedure: check type/size **before reading**, deduplicate Candidate by email, create a **new Resume** for each accepted intake, report real record numbers, and stop on failures. A missing email needs clarification, not a guessed address.

## Connect Dataverse with least privilege {#connect-dataverse}

1. On **Build**, beside **Tools**, select **Add tool**.
1. In **Add a tool**, select the **Model Context Protocol (MCP)** filter.
1. Select **Microsoft Dataverse MCP Server**.
1. Select **Add**.
1. If prompted, select or create your own Dataverse connection and finish authentication.
1. Open the added server under **Tools**.
1. Set **Authentication mode** to **User**.

    ![Agent Academy reference: Dataverse MCP authentication and available tools](../public/images/m02-2-2-5-dataverse-mcp-tools.png)

1. Turn **Allow all** off.
1. Enable **only** the five actions below. Scroll through the complete list; all unlisted actions must remain off.

    | Action | Identifier | State |
    | --- | --- | --- |
    | Search | `search` | On |
    | Describe | `describe` | On |
    | Read query | `read_query` | On |
    | Create record | `create_record` | On |
    | Update record | `update_record` | On |
    | All other actions, including table/schema changes, record deletion, skill changes, and file operations | — | Off |

    ![Agent Academy reference: restricted MCP action selection; inspect the whole list, not just the visible rows](../public/images/m02-2-2-6-dataverse-mcp-selected.png)

1. Select **Confirm**.
1. Select **Save**.

The five-action set matches the source course. The core path creates records and does not ask for updates; `update_record` is retained for compatibility with its procedures. Do not enable all actions to work around an error. Tool restrictions supplement, but do not replace, Dataverse permissions and organizational policies.

## Prove the connection reads live data {#prove-live-data}

1. Open **Preview**.
1. Select **New chat**.
1. Ask:

    ```text
    Use Microsoft Dataverse MCP Server to read the currently active Job Roles
    in Dataverse. List each job role number and title.
    ```

1. If a **Permission Required** card appears, review it and allow only the actions needed for the query.
1. Inspect the activity details for actual Dataverse calls such as `describe` and `read_query`.
1. Compare the returned titles with Hiring Hub's five active Job Roles.

Expected titles: Power Automate Specialist, Power BI Analyst, Power Platform Architect, Power Platform Consultant, and Power Platform Developer. Record numbers are assigned in your environment; **write down yours rather than assuming J1000–J1004**.

::: warning A plausible answer is not proof
No tool calls, wrong titles, or no rows means the data check has failed. Check the environment, connection identity, tool toggles, import jobs, and web knowledge sources. Do not continue to writes until the live read works.
:::

## Exit checkpoint {#exit-checkpoint}

**resume-intake** is saved; only the five listed MCP actions are enabled; authentication mode is **User**; and a fresh Preview chat reads the same five roles you can see in Hiring Hub.

Saved evaluation sets are useful, but they require extra authoring/publication time. The core uses observable Preview checks; [saved evaluations are an extension](../extensions#saved-evaluation-baseline).

**[Continue: Intake, match, and apply →](./04-pipeline)**
