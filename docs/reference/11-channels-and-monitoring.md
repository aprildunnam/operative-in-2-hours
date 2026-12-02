# Channels and monitoring reference

<div class="timebox">Optional course continuation · Source Module 11</div>

Use [Publish to a channel](#publish-to-a-channel) to install your agent in Teams or Microsoft 365 Copilot and then inspect its published sessions. Sharing with another person is optional; you can install it for yourself. Monitor activity can take up to 30 minutes to appear.

Complete the workshop's two-case **Hiring Agent + User Dataverse** checks in the [optional evaluation lab](../lab/07-evaluate-and-publish) before publishing to a channel. Keep workshop instructions intact when following versioning examples.

**Source:** [Agent Academy Module 11](https://microsoft.github.io/agent-academy/operative-nextgen/11-publish-and-monitor/), pinned revision [0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8). Selected MIT-licensed source sections retain original step images. Links, versioning guidance, and workflow conditions are adapted.

### 11.3 Stamp a version into the greeting

Once the agent is installed from a store card, the person using it has whatever version they installed. A user reporting "the agent did the wrong thing" is only useful if you know which version they were talking to. So before you publish, put the release version into the agent's own greeting, and teach the agent to answer the question directly.

1. In the left navigation select **Agents**, open the **Hiring Agent**, and on the command bar select the **…** menu, then **Settings**.

    ![Hiring Agent command menu with Settings open](../public/images/m11-11-3-1-settings-menu.png)

1. Select **Greeting and prompts**. Replace the greeting with the text below, and add `What version are you?` as a **suggested prompt** so the question is one click away in Microsoft 365 Copilot.

   ```text
   👋 Hi! You're chatting with the Hiring Agent - version 1.0.0. I file
   candidate resumes, match candidates to open roles using each role's weighted
   criteria, create job applications, and prepare interviewers. If you don't see
   "version 1.0.0" here, ask your admin to publish the latest version. Attach a
   resume or ask what I can do to get started.
   ```

    ![Greeting and prompts with the versioned welcome](../public/images/m11-11-3-2-greeting-prompts.png)

1. Close Settings. Preserve all workshop instructions and append the [release identification block](/downloads/release-instructions.txt) only if it is not already present. Set the same version in both the greeting and release block, then select **Save**.

    ![Saved instructions with scoped document rules and release version](../public/images/m11-11-3-3-version-document-rules-saved.png)

1. Open **Evaluate** and rerun **ESPC release checks** after saving the instructions.
   Confirm both cases pass **Compare meaning** at **70/100**, and inspect the live Dataverse read trace before publishing in Lab 11.4.

1. Start a **New chat** in **Preview**. Check that the greeting shows **version 1.0.0** and asking *What version are you?* returns the same version.

    ![Preview greeting showing version 1.0.0](../public/images/m11-11-3-4-version-greeting.png)

> [!TIP] Bump it every time you republish
> Change the version in both the greeting and instructions before each publish.

## Publish to a channel {#publish-to-a-channel}

### 11.4 Publish to Microsoft 365 Copilot and Teams

After publishing the Hiring Agent in the optional release lab, add a **channel** or **chat trigger** to make it available outside Studio. Use a training tenant with the applicable Teams or Microsoft 365 Copilot access and app-installation permissions. A second user is not needed to install it for yourself.

In the left navigation, select **Agents** and open the **Hiring Agent**. On **Build**, your agent will show either **Triggers** or **Channels**. The instructions below differ slightly depending on which you see. Follow the matching section, then continue with **Publish and open the agent**.

#### If you see Triggers

1. Select **Add trigger** > **Copilot** > **Chat with the agent**. Chat destinations appear alongside **Recurrence** and event connectors.

   ![Copilot and Teams providers in trigger picker](../public/images/m11-triggers-picker.png)

1. Review **About info** and select **Add trigger**.

   ![Add the Hiring Agent Copilot chat trigger](../public/images/m11-triggers-add-copilot.png)

1. Repeat with **Add trigger** > **Microsoft Teams** > **Chat with the agent** > **Add trigger**. Do not select **New channel message** or an **@mentioned** event.

   ![Add the Hiring Agent Teams chat trigger](../public/images/m11-triggers-add-teams.png)

1. Confirm both chat triggers are present. They both read **Chat with the agent**; distinguish them by their Copilot and Teams icons.

#### If you see Channels

1. Select **Add channel**. The picker offers **Teams + Microsoft 365**, **Demo website** and **App**.

   ![The Add a channel dialog listing the available channels](../public/images/m11-11-4-2-channel-picker.png)

1. Select **Teams + Microsoft 365** and confirm with **Add channel**.

   ![Teams and Microsoft 365 Add channel confirmation](../public/images/m11-11-4-3-channel-confirmation.png)

1. The **Microsoft 365 and Microsoft Teams** dialog has four tabs: **Availability**, **About info**, **Use and share** and **App manifest**.

   ![Published agent channel details dialog](../public/images/m11-11-4-4-channel-details.png)

1. Select **Availability** and choose **Microsoft Copilot and Microsoft Teams**. Read the warning that **this setting cannot be changed after publishing**.

   ![Teams and Microsoft 365 publication and Copilot availability enabled](../public/images/m11-11-4-5-channel-prepared.png)

1. Select **About info** and review the **Short description**, **Long description**, **Developer name**, **Website**, and **Terms of use** fields. Review the Copilot disclaimer if shown.

   ![About info for the Agent Store listing](../public/images/m11-11-4-6-about-info.png)

1. Select **Save** to apply the channel settings.

#### Publish and open the agent

1. Close any open configuration dialog, then select **Publish** > **Publish agent** and wait for publication to finish.

1. If you see **Triggers**, open the **Microsoft Teams** chat trigger and select **Use and share**. If the tab is disabled, wait for publication to finish.

   ![Teams trigger with its published Teams link](../public/images/m11-triggers-teams-link.png)

1. If you see **Channels**, open **Teams + Microsoft 365** and select **Use and share**.

   ![The Use and share tab offering both host links](../public/images/m11-11-4-7-channel-enabled.png)

1. Select **View in Microsoft Teams**. Teams opens the agent's store card with the supported client and a link to the requested permissions. The action reads **Open** if you already installed this version during an earlier run.

   ![The Hiring Agent store card in Teams](../public/images/m11-11-4-8-teams-agent-details.png)

1. Select **Add**. Teams installs the agent for **you only** and opens it as its own chat. If the action reads **Open**, select it to return to the installed agent's chat.

1. Send it a question that can only be answered from your data, so you are testing the *published* agent rather than the model:

   ```text
   Which open roles are we hiring for right now? List the role number and title
   for each.
   ```

   The reply should name real role numbers (**J####**) from your Job Roles table.

   ![The published agent answering from Dataverse in Teams](../public/images/m11-11-4-10-teams-first-reply.png)

1. If you see **Triggers** in Copilot Studio, open the **Copilot** chat trigger and select **Use and share**.

   ![Copilot trigger with its separate Copilot link](../public/images/m11-triggers-copilot-link.png)

1. If you see **Channels**, open **Teams + Microsoft 365** and select **Use and share**.

   ![The combined channel offering Teams and Copilot links](../public/images/m11-11-4-7-channel-enabled.png)

1. Select **View in Microsoft Copilot** to open the **Hiring Agent** in **Microsoft 365 Copilot**. If an **Agent Store** card opens, review the app **version** and requested permissions, then select **Add** or **Open**.

   ![The Hiring Agent open in Microsoft 365 Copilot](../public/images/m11-11-4-11-agent-store-add.png)

**If Teams tries to open the desktop app.** The **View in Microsoft Teams** link goes through a launcher that offers to open the Teams desktop client.
Choose **Use the web app instead** if you want to stay in the browser - the agent behaves identically
in both.

<!-- Separate adjacent callouts for Markdownlint. -->
> [!WARNING] Publish from a training tenant
> Publishing and adding the agent makes it available to users in your tenant, so do this only in a
> **sandbox/training** tenant.

### 11.5 Share with the right people

Publishing makes the agent *available*, while **sharing** decides *who can use it*. The **Share** button stays disabled until the agent is **published to Microsoft 365** - which you just did - so it's now live.

Sharing with a colleague or group is optional for this lab. You can keep access limited to yourself.

1. On the **Hiring Agent** toolbar, select **Share** to open **Share Hiring Agent**.

   ![Share Hiring Agent access dialog](../public/images/m11-11-5-1-share-dialog-open.png)

1. Optionally, in **Add a name, group, or email**, type a colleague or security group and select them from the directory. In **Add people**, keep **Can use** selected, then select **Share**. You (the **Owner**) are already listed.

1. Keep **Org-wide sharing for use access** turned off to limit access to the owner and invited people. Turning it on lets anyone in the organization use the agent.

   ![Organization-wide use access turned off](../public/images/m11-11-5-3-share-roles.png)

1. Use **Copy sharing link** if you need an install link, then close the dialog. A link only works for users who **already have access**.

   ![The sharing list with only the owner granted access](../public/images/m11-11-5-4-sharing-saved.png)

### 11.6 End-to-end test from Microsoft 365 Copilot

Now pretend that we are shipping a second release, then run the main hiring chain from the surface a hiring manager would use.

1. On the Hiring Agent's **Build** tab select **Settings**, then **Greeting and prompts**, and change only the version number in the greeting from **1.0.0** to **1.1.0**. Make the same change under *Release identification* in **Instructions**, leaving all other instructions unchanged. Select **Save**, then **Publish**.

1. Open the **Hiring Agent** in **Microsoft 365 Copilot** and select the **What version are you?** starter you added in Lab 11.3:

   ```text
   What version are you?
   ```

   It should answer **1.1.0**. If it still says **1.0.0**, wait for publishing to finish and ask again in a **new** chat.

1. **Attach Taylor's resume**, `TAYLOR TESTPERSON (FICTITIOUS).pdf`, from the sample resumes you downloaded in [Mission 05](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/).

1. File the candidate first:

   ```text
   File this candidate.
   ```

1. Watch the **skill + Dataverse MCP** intake the candidate and report the Candidate and Resume numbers (C#####/R#####).

   Keep the same conversation for the following prompts. Retain the Candidate and Resume numbers so you can verify the saved lookups in Hiring Hub.

1. Ask for the weighted match in a separate turn:

   ```text
   Match the candidate and resume you just filed to the best open role.
   ```

1. Review the recommendation, then explicitly confirm the matched role before creating a Job Application:

   ```text
   I confirm job role J1004. Create the application for the candidate and resume
   you just filed. If this candidate already has an application for J1004, I
   confirm updating that application's Resume lookup to the resume you just
   filed. Reuse its Application Number and do not create a duplicate. Verify the
   saved Candidate, Resume, and Job Role links before reporting the Application
   Number.
   ```

1. Confirm that the agent reports the Job Application number (A#####). A candidate used in an earlier mission may already have an application for this role. In the **Hiring Hub**, open the reported application and check that its **Candidate**, **Resume**, and **Job Role** lookups match the numbers confirmed above. The **Resume** must be the one returned by this intake before we generate the document.

1. Now ask for the interview preparation, so the connected agent and the document skill work from a completed application:

   ```text
   Now prepare interview questions for that role and generate the interview-prep
   document.
   ```

1. Watch the **connected Interview Agent** prepare questions and the **Python document skill** return the **`.docx`**.

1. Verify in the **Hiring Hub** app that the Candidate, Resume, and Job Application rows remain linked, and check that the downloaded document names the reported application and uses the current resume.

1. **Only if you also completed the original workflow missions:** email the monitored mailbox a resume and confirm the **autonomous intake workflow** files a row and posts the **Teams card**. Open the workflow's **Activity** tab and select the newest run to inspect it node by node.

You have just tested **orchestration, skills, MCP, multimodal intake, matching, applications, a connected agent, and a Python document** from the published channel.

### 11.7 Review published sessions in Monitor

Use **Evaluate** to compare saved cases before release. Use **Monitor** to inspect sessions from the published agent.

1. On the **Hiring Agent**, open **Monitor**.

1. Read the **Overview** cards for the selected time range: **Total sessions**, **Total users**, **Avg duration**, and **Success rate**. Preview conversations do not appear here.

   ![Monitor overview and Sessions list](../public/images/m11-11-7-1-monitor-published-activity.png)

1. Review additional run, reaction and credit metrics when available.

1. Set the **Time range**, choose the **Started by** filter when available, and select **See all** to inspect the available sessions. New activity can take up to 30 minutes to appear. If sessions are available, select **Download Sessions**, choose the UTC date range containing the conversation, then filter **ChatTranscript** by a reported record number (R#####, C#####, or A#####), or use **SessionId** to identify it.

**[Continue with Agent Academy →](../extensions)**
