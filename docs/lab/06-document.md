---
next: false
---
# 6. Optional: Generate the interview-prep document

<div class="timebox">Optional · 10 minutes · Source Module 06</div>

The core workshop is complete after Chapter 5. Continue here if you have time or return after the workshop. Install Agent Academy's **interview-prep document skill** and use it to create a Word document from your saved application.

The model prepares grounded content; bundled Python controls the Word document's layout. No local Python installation is needed.

## Install the reference skill {#install-reference-skill}

1. Download [interview-prep-document-skill.zip](/downloads/interview-prep-document-skill.zip). On **Hiring Agent → Build → Skills**, select **Add skill**.

    ![Agent Academy: Skills building block](../public/images/m06-6-2-1-add-skill-button.png)

1. Select **Upload a skill**.

    ![Agent Academy: Upload a skill](../public/images/m06-6-2-2-upload-a-skill.png)

1. Upload the ZIP **without extracting or nesting it**, then **Save**. It contains root-level `SKILL.md` and `generate_interview_doc.py`. You should see `interview-prep-document` beside your other three skills.

    ![Agent Academy: four installed skills](../public/images/m06-6-2-3-document-skill-added.png)

1. Append the following to the Hiring Agent's existing **Instructions** ([download text](/downloads/document-routing.txt)), then **Save**. Preserve the earlier intake/confirmation rules and the connected specialist's description.

    <<< @/public/downloads/document-routing.txt

    ![Agent Academy: Hiring Agent Build canvas with the installed document skill; append the workshop routing text to Instructions](../public/images/m06-6-2-3-document-skill-added.png)

## Produce one useful document {#generate-once}

1. In **Hiring Agent → Preview → New chat**, replace `A#####` with your actual application number and send:

    ```text
    Create an interview prep document for job application A#####.
    ```

    The installed skill must read the linked records, run its bundled renderer, and return a downloadable **interview_prep.docx**. A chat message claiming success without the attachment does not complete this task.

    ![Agent Academy: generated interview_prep.docx download](../public/images/m06-6-3-2-document-download.png)

1. Download and open the document. Confirm it is for your Candidate and Role and contains the criteria/evidence table and grouped interview questions.

    ![Agent Academy: interview preparation document open in Word](../public/images/m06-6-3-3-document-structure-verified.png)

**Checkpoint:** a real, downloadable Word document for your **A#####**. If the skill or `python-docx` is unavailable, report the failure; do not substitute a generic chat answer or try a network package install.

For optional code-learning examples, download the [reference input JSON](/downloads/interview_input.sample.json) and <a href="/operative-in-2-hours/downloads/interview_prep.sample.docx" download>reference Word document</a>. These examples are not your actual application data or proof of your generated result.

## Optional lab complete {#workshop-complete}

You got hands-on with the **Microsoft Copilot Harness**, built a **multi-agent system**, and extended it with **skills and MCP integration** to work with live data and generate a document.

If you have time, try the optional evaluation and publishing lab.

<div class="lab-actions">

[Optional: Evaluate and publish →](./07-evaluate-and-publish)

</div>

## Keep learning {#keep-learning}

- [Complete the full Operative NextGen course](https://aka.ms/agent-academy/operative-nextgen)
- [Explore more on Agent Academy](https://aka.ms/agent-academy)
- [Learn more with April](https://learnwithapril.com)
