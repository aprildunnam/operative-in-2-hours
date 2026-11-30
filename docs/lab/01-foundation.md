---
next:
  text: Create the Hiring Agent
  link: /lab/02-agent
---
# 1. Import the foundation

<div class="timebox">30 minutes · Lab clock 0–30 · Agent Academy Mission 01</div>

**Outcome:** the Operative solution, Hiring Hub app, five Job Roles, and 25 correctly linked Evaluation Criteria exist in your own environment. No agent is pre-provisioned.

## Why import first? {#why-import-first}

Skills describe procedures; tools operate on actual records. The solution supplies five tables: Candidate, Resume, Job Role, Job Application, and Evaluation Criteria. The **Hiring Hub** model-driven app lets you independently check what the agent writes later.

::: warning Use a non-production environment
Confirm the environment name before every import. Importing creates customizations. Each attendee should use their own environment; separate agents in a shared environment do not isolate the sample records.
:::

## Import and publish the solution {#import-and-publish}

1. Open [Copilot Studio new experience](https://copilotstudio.preview.microsoft.com).
1. Expand the left navigation.
1. From the environment picker at the bottom, select your prepared workshop environment.
1. Confirm the home page has **Agent** and **Workflow** cards for the Microsoft Copilot harness. Some rollout versions still label these **GitHub Copilot**.
1. From the left navigation, select **More**.
1. Under **Explore**, select **Solutions**. A new browser tab opens.
1. Download [Operative_3_0_0_0.zip](/downloads/Operative_3_0_0_0.zip). **Do not extract it.**
1. In **Solutions**, select **Import solution**.
1. In the import panel, select **Browse**.
1. Select the downloaded ZIP.
1. Select **Next**.
1. Review the solution name **Operative** and version **3.0.0.0**.
1. Select **Import**.
1. Wait for **Solution 'Operative' imported successfully**. Do not submit a second import while the first is running.
1. Open **Operative** from the solution list.
1. Check that the five tables and **Hiring Hub** model-driven app are present.

    ![Agent Academy reference: Operative solution and its imported objects](../public/images/m01-1-1-8-operative-solution.png)

1. Select **Publish all customizations**.
1. Wait for publication to complete before opening the app.

::: tip Use the import wait
While the import runs, download both CSVs and the Avery resume from the [field kit](../downloads). Read the next mapping instructions, but do not start importing rows until the solution is ready.
:::

If the import has not completed by lab minute **15**, tell the facilitator. Read the actual import job status/error; do not remove dependencies, repeatedly re-import, or continue as if the tables exist.

## Import five Job Roles {#import-job-roles}

1. In **Operative → Objects**, select **Apps**.
1. Select the **Hiring Hub** model-driven app row.
1. From the command bar or row menu, select **Play**. Sign in if prompted.
1. In Hiring Hub, select **Job Roles**.
1. Open the command bar's **More** menu (three dots).
1. Select the arrow beside **Import from Excel**.
1. Select **Import from CSV**.
1. Select **Choose File**.
1. Choose [job-roles.csv](/downloads/job-roles.csv).
1. Leave **Owner For Imported Records** set to yourself.
1. Select **Next**.
1. Keep the comma delimiter and **First row contains column headings**.
1. Select **Review Mapping**.
1. Confirm all four mappings:

    | CSV field | Table field |
    | --- | --- |
    | Job Title | Job Title |
    | Close Date | Close Date |
    | Description | Description |
    | Number of Hires | Number of Hires |

    ![Agent Academy reference: the four Job Role field mappings](../public/images/m01-1-2-7-review-mapping-job-roles.png)

1. Select **Finish Import**.
1. Select **Done**.
1. Select **Refresh** until the five roles appear. If no rows appear, check the import job result rather than uploading the file again.

Expected titles: **Power Automate Specialist**, **Power BI Analyst**, **Power Platform Architect**, **Power Platform Consultant**, and **Power Platform Developer**.

## Import 25 Evaluation Criteria {#import-evaluation-criteria}

Import these **after** the Job Roles succeed; each criterion must resolve its parent role.

1. In Hiring Hub, select **Evaluation Criteria**.
1. Open **More → Import from Excel** using its submenu arrow.
1. Select **Import from CSV**.
1. Select **Choose File**.
1. Choose [evaluation-criteria.csv](/downloads/evaluation-criteria.csv).
1. Select **Next**.
1. Select **Review Mapping**.
1. Beside the **Job Role** lookup, select the magnifying glass.
1. Select **Job Title** as the matching field.

    ![Agent Academy reference: Job Role lookup matched on Job Title](../public/images/m01-1-2-13-jobrole-lookup-mapped.png)

1. Select **OK**.
1. Confirm the other fields map to their corresponding display names.
1. Select **Finish Import**.
1. Select **Done**.
1. Select **Refresh** until 25 criteria appear.

## Exit checkpoint {#exit-checkpoint}

Do not treat a submitted import as a successful import. Check:

- **Operative 3.0.0.0** is imported and published.
- Hiring Hub opens in the **same environment**.
- There are **5 Job Roles** and **25 Evaluation Criteria**.
- Each role has **5 criteria**, linked to the correct Job Role, whose weights sum to **100**.

Open or filter the criteria by Job Role to check the links. An unresolved lookup or duplicate data will undermine matching; fix it now with [troubleshooting](../troubleshooting).

Keep Hiring Hub open in a second tab.

**[Continue: Create the Hiring Agent →](./02-agent)**
