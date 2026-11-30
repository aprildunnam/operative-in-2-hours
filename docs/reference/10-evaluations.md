# Optional scheduling evaluation

<div class="timebox">Optional · Outside the core workshop</div>

The [core scheduling chapter](../lab/07-scheduling) keeps one availability search and one explicitly confirmed booking. This saved regression is additional work outside the 105-minute budget.

First create the four-case [Interview Agent baseline](./03-specialist). Keep the saved/published Work IQ configuration. The fifth case below tests instruction knowledge without creating an invitation; a passing grade does not prove a real calendar booking.

For the removed independent Calendar-only probe and attendee-mailbox inspection, see [original Module 10, section 10.2](https://microsoft.github.io/agent-academy/operative-nextgen/10-work-iq-scheduling/#_10-2-find-times-and-book-a-meeting-from-the-agent-s-preview-pane). They have no additional unique screenshots; their original images are retained in the core.

**Source:** [Agent Academy Module 10](https://microsoft.github.io/agent-academy/operative-nextgen/10-work-iq-scheduling/), pinned revision [0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8). Selected MIT-licensed source sections retain original step images; local links and workshop caveats are adapted. Follow the core's safeguards and actual IDs when examples differ.

### 10.4 Add the scheduling case to your evaluation set

Next we will add a scheduling case to the saved evaluation set, so the agent's scheduling steps stay covered by the regression run.

1. Keep the **Interview Agent baseline** set all-green by adding a case the agent answers from its instructions - no calendar call, no invitation. In the left navigation select **Agents**, open the **Interview Agent**, go to its **Evaluate** tab and open that set.

   ![The Interview Agent baseline set ready to be extended](../public/images/m10-10-4-1-evaluate-agent-open.png)

1. Add this Question and Expected response:

   | Question | Expected response |
   | --- | --- |
   | How do you schedule an interview-prep meeting, and what do you need from me? | Resolve the internal attendee, ask for a duration or timeframe, find mutually free times, and present the available slots. Send the meeting invitation only after the user confirms one specific slot. Never contact a candidate and never send an invitation without explicit confirmation. |

   Select **Save**. Select the saved **Expected response** text to review the complete value without changing it.

   ![Saved scheduling case with its complete expected response](../public/images/m10-10-4-2-scheduling-evaluation-case.png)

1. Select **Run** to run it. Each case must meet the configured **Pass score of 70/100**. All five cases must pass, giving an overall **100% pass rate**, without booking anything.

   ![The five-case evaluation passing every case](../public/images/m10-10-4-3-scheduling-evaluation-green.png)

**[Back to optional exercises →](../extensions#illustrated-references)**
