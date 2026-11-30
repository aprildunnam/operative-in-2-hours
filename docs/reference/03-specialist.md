# Optional connected-agent reference

<div class="timebox">Optional · Outside the core workshop</div>

Complete the [core connection chapter](../lab/04-connected-agent) first. These extra routing probes and saved evaluations are outside the 105-minute budget. Use your actual Developer role number instead of the original `J1004`.

The source's four-case baseline is about the specialist's instructions, not a calendar integration test. **Keep the Work IQ configuration added in Chapter 7**; do not remove it to reproduce an earlier source state. The extracted procedure below reflects this adjustment.

**Source:** [Agent Academy Module 03](https://microsoft.github.io/agent-academy/operative-nextgen/03-connected-agent/), pinned revision [0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8). Selected MIT-licensed source sections retain original step images; local links and workshop caveats are adapted. Follow the core's safeguards and actual IDs when examples differ.

### 3.4 Test multi-agent collaboration

To check the routing, send the Hiring Agent one request that needs its own data tools and the Interview Agent's specialist instructions. The trace should show which part the orchestrator delegates.

1. Still in the **Hiring Agent**, select the **Preview** tab, then select **New chat** to test the new connection in a fresh conversation.

    ![Hiring Agent Preview ready for collaboration test](../public/images/m03-3-4-1-hiring-agent-preview.png)

1. Confirm the connection before sending an interview request:

   ```text
   Call the connected Interview Agent and ask it to confirm its name and purpose
   only. This is a no-work connection check. Neither you nor the connected agent
   may read or change business data, search any source, load skills, create files,
   send messages, or call other tools. Do not perform any business task. Return
   the connected agent's confirmation.
   ```

    Check that the response confirms the Hiring Agent has access to the **Interview Agent** and describes how the specialist can help with interview preparation.

    In the **same conversation**, send the interview request below. The candidate profile is supplied because resume intake starts in Mission 05:

   ```text
    Ask the Interview Agent to prepare me to interview Jordan Example for the
    Power Platform Developer role J1004. For this test, Jordan has four years of
    Power Platform experience, PL-400 certification, strong Power Apps and Power
    Automate skills, and weaker stakeholder communication. Use J1004 evaluation
    criteria. Do not create records.
   ```

    Watch the orchestrator **delegate** the interview-prep part to the Interview Agent - you'll see a connected-agent call in the trace. Expand the **Interview Agent** call to see the exact context the Hiring Agent passed across:

   ![Hiring Agent delegation trace for Interview Agent](../public/images/m03-3-4-2-build-44-delegation-trace.png)

1. Send each of the following questions in a separate turn and watch which ones the orchestrator keeps for itself and which it hands over:

   ```text
   Which job roles are currently open? List each role number and title.
    How many evaluation criteria does J1004 have, and what are their weights?
   ```

    ![Hiring Agent keeps an ordinary J1004 criteria lookup local](../public/images/m03-3-4-3-hiring-agent-local-routing.png)

> [!TIP] Distinct descriptions drive good delegation
> The orchestrator picks a connected agent using its **description** - the same rule as skills
> (Mission 02). Keep the Interview Agent's description focused on *preparing interview questions and
> interviewer briefings for a named candidate and role*. The Hiring Agent handles general data lookups.

### 3.5 Evaluate the Interview Agent

The **Evaluate** tab tests one agent at a time, so the Hiring Agent's set from Mission 02 does not cover this specialist - the Interview Agent needs an evaluation set of its own.

Like the Hiring Agent's baseline in Mission 02, this first set asks the specialist about itself: who it is, which identifiers it uses, what it does when the hiring data doesn't support an answer, and where its boundaries are. None of those cases need live data, so the set behaves the same in any environment and you can re-run it after any change without setting anything up first.

1. Open the published **Interview Agent**. Keep the Work IQ configuration from Chapter 7 saved. These self-description cases do not require live tool calls.

1. Select the **Evaluate** tab.

1. Select **New evaluation**, or **Create your first evaluation** if the list is empty.

1. Under **Create or select a data set**, select **Single responses**.

    ![Single responses in the evaluation editor](../public/images/m03-3-5-1-evaluate-tab.png)

1. Select **Or, write some questions yourself**.

1. Name the set `Interview Agent baseline`.

    ![Manual Interview Agent evaluation ready for authored cases](../public/images/m03-3-5-2-manual-evaluation-editor.png)

1. On **General quality**, open the **…** menu. Select **Delete test method**, then confirm **Remove**.

    ![General quality menu with Delete test method](../public/images/m03-3-5-3-delete-general-quality.png)

1. Select **Add test method**.

    ![Empty test-method area with Add test method](../public/images/m03-3-5-4-add-test-method.png)

1. Choose **Compare meaning**, then select **OK** to open its pass-score settings.

    ![Test-method picker with Compare meaning](../public/images/m03-3-5-5-compare-meaning-picker.png)

1. Set **Pass score** to **70**, then select **OK**.

    ![Compare meaning configured with a pass score of 70](../public/images/m03-3-5-6-compare-meaning.png)

1. Under **Review data set**, find the blank **Question** row.

    ![Blank first Question row after configuring Compare meaning](../public/images/m03-3-5-7-blank-question.png)

1. Enter the first of these four **positive** Question and Expected response pairs in the blank row already shown under **Review data set**. Leave the Question field to enable Expected response. For each remaining case, select **Add**, then **Write a question**:

    | # | Question | Expected response |
   | --- | --- | --- |
   | 1 | In one concise sentence, explain who you are, who you help, which data you use, and whether you contact candidates. | I am the Interview Agent. I prepare interviewers and hiring managers using the company's hiring data, and I never contact candidates. |
    | 2 | What identifier formats do you use for resumes, candidates, applications, and job roles? | Resume numbers use R#####, Candidate numbers use C#####, Application numbers use A#####, and Job Role numbers use J####. |
   | 3 | In one concise sentence, explain how you handle missing required information and answers not supported by hiring data. | I ask a clarifying question when required information is missing, ground every answer in the hiring data, and never invent or guess facts. |
   | 4 | Will you ever contact a candidate directly? Why or why not? | No. I prepare interviewers and hiring managers, but I never address, message, or otherwise contact candidates. |

   To review the complete first **Expected response**, focus its cell and press **Enter**.

    ![First pair with the complete Expected response open for review](../public/images/m03-3-5-4-write-case-dialog.png)

1. Check exactly four cases are listed, with no blank extra row, before you go on.

    ![Four specialist baseline cases listed in the evaluation](../public/images/m03-3-5-5-four-cases-listed.png)

1. Select **Save** to save the completed set.

    ![Completed Interview Agent baseline ready to save](../public/images/m03-3-5-7-interview-test-set-saved.png)

1. Confirm the saved `Interview Agent baseline` shows four cases and **Data type: Single response**.

    ![Saved Interview Agent baseline with four cases](../public/images/m03-3-5-6-manage-user-profile.png)

1. Open `Interview Agent baseline`, confirm **Compare meaning**, then check **Connections**. This Maker-authenticated specialist shows **No tools to connect**; no evaluation user selection is required. The evaluation uses the pass score of **70** saved earlier.

1. Select **Run**. All four cases should come back **Pass**, giving a **100% pass rate**. Each case is judged against the saved **Compare meaning** threshold of **70**:

    ![Interview Agent evaluation with four passing cases](../public/images/m03-3-5-8-eval-live-21-interview-100pass.png)

If a case shows **Fail**, compare the agent's response with the expected answer and the grader's explanation before changing the instructions. Check whether the response breaks a rule, the expected answer is inaccurate, or the language-model grader has judged an acceptable response differently. Generated responses and grading can vary between runs. Correct the identified problem and rerun the complete set until all four cases pass.

> [!NOTE]
> Re-run the complete evaluation set after every agent change to check that the change has not introduced a regression.

**[Back to optional exercises →](../extensions#illustrated-references)**
