---
next:
  text: Create the Hiring Agent
  link: /lab/02-agent
---
# 1. Import the foundation

<div class="timebox">25 minutes</div>

Import the solution and load the sample roles and evaluation criteria into Hiring Hub.

Use your Dataverse developer environment.

## Import and publish {#import-and-publish}

1. Open a new tab and go to [Power Apps](https://make.powerapps.com).

1. Select **Get started** if you see the **Welcome to Power Apps** screen.

    ![Power Apps welcome screen with Get started](../public/images/foundation-power-apps-get-started.png)

1. Select the **Environment** picker in the **upper right-hand corner** and switch to **your Dataverse developer environment**. The screenshot shows **Dev One** as an example.

    ![Power Apps environment picker; choose your Dataverse developer environment](../public/images/foundation-power-apps-environment.png)

1. Select the **Solutions** tab in the **left navigation**.

    ![Solutions in the Power Apps left navigation](../public/images/foundation-power-apps-solutions.png)

1. Download [Operative_3_0_0_0.zip](/downloads/Operative_3_0_0_0.zip), keep it zipped, and select **Import solution**.

    ![Agent Academy: Import solution command](../public/images/m01-1-1-4-operative-download-ready.png)

1. In the import panel, select **Browse**.

    ![Agent Academy: Browse in the import panel](../public/images/m01-1-1-5-import-solution-panel.png)

1. Select the downloaded ZIP, then **Next**.

    ![Agent Academy: selected ZIP and Next](../public/images/m01-1-1-6-browse-solution.png)

1. Confirm **Operative**, version **3.0.0.0**, then select **Import**.

    ![Agent Academy: solution details and import confirmation](../public/images/m01-1-1-7-import-confirm.png)

1. Wait for **Solution 'Operative' imported successfully**, then open **Operative**. It contains the hiring tables and **Hiring Hub** app, not prebuilt agents or sample rows.

    ![Agent Academy: imported Operative solution](../public/images/m01-1-1-8-operative-solution.png)

1. Select **Publish all customizations** and wait for completion.

    ![Agent Academy: Publish all customizations](../public/images/m01-1-1-9-customizations-published.png)

Download [job-roles.csv](/downloads/job-roles.csv), [evaluation-criteria.csv](/downloads/evaluation-criteria.csv), and [Avery's fictional resume](/downloads/AVERY%20EXAMPLE%20(FICTITIOUS).pdf) while the solution imports. If the import is taking longer than expected or has failed, ask the facilitator; do not start a duplicate import.

The CSVs are unmodified; their role close dates may be in the past. This workshop uses **Active** status, not close date, to select sample roles. Never change business data silently to make a demonstration work. Microsoft assets are pinned to [Agent Academy revision 0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8).

## Load the sample data {#load-sample-data}

1. In **Operative → Objects → Apps**, select **Hiring Hub**, then **Play**. Complete sign-in if requested.

    ![Agent Academy: Hiring Hub app in the imported solution](../public/images/m01-1-2-1-solution-apps.png)

1. In Hiring Hub, select **Job Roles**.

    ![Agent Academy: Job Roles before import](../public/images/m01-1-2-2-job-roles-open.png)

1. Open the command bar's **More** menu and the arrow beside **Import from Excel**.

    ![Agent Academy: Import from Excel submenu arrow](../public/images/m01-1-2-3-import-from-excel.png)

1. Select **Import from CSV**.

    ![Agent Academy: Import from CSV](../public/images/m01-1-2-4-import-from-csv.png)

1. Choose [job-roles.csv](/downloads/job-roles.csv). Keep **Owner For Imported Records** set to yourself.

    ![Agent Academy: attached Job Roles CSV](../public/images/m01-1-2-5-csv-upload.png)

1. Select **Next**. Keep the comma delimiter and **First row contains column headings**, then select **Review Mapping**.

    ![Agent Academy: CSV delimiter settings](../public/images/m01-1-2-6-csv-delimiter.png)

1. Confirm the automatic mappings: **Job Title**, **Close Date**, **Description**, and **Number of Hires**.

    ![Agent Academy: Job Role field mappings](../public/images/m01-1-2-7-review-mapping-job-roles.png)

1. Select **Finish Import**, then **Done**. Refresh until the **five roles** appear before importing criteria.

    ![Agent Academy: five imported Job Roles](../public/images/m01-1-2-8-job-roles-grid.png)

1. Select **Evaluation Criteria**.

    ![Agent Academy: Evaluation Criteria before import](../public/images/m01-1-2-9-evaluation-criteria-open.png)

1. Open **More → Import from Excel → Import from CSV** using the submenu arrow.

    ![Agent Academy: Evaluation Criteria CSV import command](../public/images/m01-1-2-10-import-from-csv-criteria.png)

1. Choose [evaluation-criteria.csv](/downloads/evaluation-criteria.csv), then select **Next → Review Mapping**.

    ![Agent Academy: criteria mappings and unresolved Job Role lookup](../public/images/m01-1-2-11-review-mapping-criteria.png)

1. Beside **Job Role**, select the magnifying glass to configure the lookup.

    ![Agent Academy: Job Role lookup panel](../public/images/m01-1-2-12-jobrole-lookup-panel.png)

1. Select **Job Title** as the matching field, then **OK**. This links each criterion to its imported role.

    ![Agent Academy: Job Title selected for lookup matching](../public/images/m01-1-2-13-jobrole-lookup-mapped.png)

1. Select **Finish Import**, then **Done**. Refresh until **25 criteria** appear.

    ![Agent Academy: twenty-five imported criteria](../public/images/m01-1-2-14-evaluation-criteria-grid.png)

**Checkpoint:** solution import and publication succeeded; both CSV imports succeeded, with 5 roles and 25 criteria. Do not retry an import without checking its job status.

<div class="lab-actions">

[Continue: Create the Hiring Agent →](./02-agent)

</div>
