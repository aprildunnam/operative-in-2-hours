# 3. Skills and live data

<div class="timebox">12 minutes · Lab clock 33–45 · Source Module 02</div>

Instructions define the agent's boundaries. A skill supplies a procedure; a tool supplies the actual capability. Add the intake skill and its live data connection.

The downloadable `.txt` files contain text to paste into fields, not uploadable skill bundles. For the three text skills in this workshop, use **Create from blank**; do not upload a `.txt` as `SKILL.md`.

## Add resume-intake {#create-resume-intake}

1. On **Hiring Agent → Build**, beside **Skills**, select **Add skill**.

    ![Agent Academy: Add skill](../public/images/m02-2-1-1-build-15-add-skill.png)

1. Select **Create from blank**.

    ![Agent Academy: Create from blank](../public/images/m02-2-1-2-blank-skill-editor.png)

1. Set **Name** to `resume-intake`.

    ![Agent Academy: intake skill name](../public/images/m02-2-1-3-resume-intake-name.png)

1. Copy and paste the following as the **Description**,

    ```text
    Use whenever a candidate resume is provided in chat. Checks the file,
    reads the resume, creates or reuses the Candidate, and creates a new linked
    Resume record in Dataverse. Does not match roles or create Job Applications.
    ```

    ![Agent Academy: Description field; use the workshop description above](../public/images/m02-2-1-4-resume-intake-description.png)

1. Copy and paste the following as the **Instructions** ([download text](/downloads/resume-intake.txt)):

    <<< @/public/downloads/resume-intake.txt

    ![Agent Academy: completed skill form; use the workshop instructions above](../public/images/m02-2-1-5-build-16-skill-blank.png)

1. Select **Create**, then **Save** on the agent.

    ![Agent Academy: saved intake skill](../public/images/m02-2-1-6-build-17-skill-created.png)

## Add Dataverse MCP {#connect-dataverse}

1. Beside **Tools**, select **Add tool**.

    ![Agent Academy: Add tool](../public/images/m02-2-2-1-tool-catalog-open.png)

1. Select the **Model Context Protocol (MCP)** filter.

    ![Agent Academy: MCP catalog](../public/images/m02-2-2-2-build-04-mcp-list.png)

1. Select **Microsoft Dataverse MCP Server**, then **Add**.

    ![Agent Academy: Dataverse MCP server details](../public/images/m02-2-2-3-build-05-dataverse-mcp-detail.png)

1. Select or create your own Dataverse connection if prompted. Confirm the server appears under **Tools**.

    ![Agent Academy: installed Dataverse MCP server](../public/images/m02-2-2-4-build-06-dataverse-mcp-added.png)

1. Open the installed server and set **Authentication mode** to **User**.

    ![Agent Academy: User authentication mode](../public/images/m02-2-2-5-dataverse-mcp-tools.png)

1. Turn **Allow all** off. Enable **only** the five actions below, then select **Confirm → Save**. Scroll through the entire tool list; the screenshot only shows part of it.

    | Action | Identifier |
    | --- | --- |
    | Search | `search` |
    | Describe | `describe` |
    | Read query | `read_query` |
    | Create record | `create_record` |
    | Update record | `update_record` |

    Leave **all other actions off**, including table changes, record deletion, skill changes, and file operations. This is the source course's five-action set; do not enable everything to bypass an error.

    ![Agent Academy: restricted Dataverse actions](../public/images/m02-2-2-6-dataverse-mcp-selected.png)

**Checkpoint:** the saved agent has `resume-intake` and the restricted **User** connection. If MCP is missing, resolve its environment/policy prerequisites with the administrator.

<div class="lab-actions">

[Continue: Connect the Interview Agent →](./04-connected-agent)

</div>
