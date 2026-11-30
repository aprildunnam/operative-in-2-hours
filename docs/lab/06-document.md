# 6. Generate the interview-prep document

<div class="timebox">10 minutes · Lab clock 80–90 · Source Module 06</div>

Use the **ready-made reference Python skill ZIP** supplied by Agent Academy. The source explicitly permits skipping skill authoring. We do **not** create a Skill Builder agent, write Python, compare two generated documents, or build an evaluation set during the core.

The model prepares grounded content; bundled Python controls the Word document's layout. No local Python installation is needed.

## Install the reference skill {#install-reference-skill}

1. Download [interview-prep-document-skill.zip](/downloads/interview-prep-document-skill.zip). On **Hiring Agent → Build → Skills**, select **Add skill**.

    ![Agent Academy: Skills building block](../public/images/m06-6-2-1-add-skill-button.png)

1. Select **Upload a skill**.

    ![Agent Academy: Upload a skill](../public/images/m06-6-2-2-upload-a-skill.png)

1. Upload the ZIP **without extracting or nesting it**, then **Save**. It contains root-level `SKILL.md` and `generate_interview_doc.py`. You should see `interview-prep-document` beside your other three skills.

    ![Agent Academy: four installed skills](../public/images/m06-6-2-3-document-skill-added.png)

1. Append the following to the Hiring Agent's existing **Instructions**, then **Save**. Do not replace the earlier intake/confirmation rules. The connected specialist's description already excludes documents, so it needs no further edit.

    <<< @/public/downloads/document-routing.txt

    ![Agent Academy: Hiring Agent Build canvas with the installed document skill; append the workshop routing text to Instructions](../public/images/m06-6-2-3-document-skill-added.png)

## Produce one useful document {#generate-once}

1. In **Hiring Agent → Preview → New chat**, replace `A#####` with your actual application number and send:

    ```text
    Create an interview prep document for job application A#####.
    ```

    The installed skill must read the linked records, run its bundled renderer, and return a downloadable **interview_prep.docx**. A chat message claiming success without the attachment does not complete this task.

    ![Agent Academy: generated interview_prep.docx download](../public/images/m06-6-3-2-document-download.png)

1. Download and open the document once. Confirm it is for your Candidate and Role and contains the criteria/evidence table and grouped interview questions. This is the single artifact check; do not generate a second copy for comparison.

    ![Agent Academy: interview preparation document open in Word](../public/images/m06-6-3-3-document-structure-verified.png)

**Minimum checkpoint:** a real, downloadable Word document for your **A#####**. If the skill or `python-docx` is unavailable, report the failure; do not substitute a generic chat answer or try a network package install. The Hiring Agent does not need publishing to use its saved skill in Preview.

**[Continue: Schedule the internal prep meeting →](./07-scheduling)**
