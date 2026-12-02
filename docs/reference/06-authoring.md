# Optional document-authoring reference

<div class="timebox">Optional · Outside the core workshop</div>

The [optional document chapter](../lab/06-document) uses the supplied reference ZIP. The full builder workflow below is extra learning, not required preparation. It creates a **third agent**, Skill Builder, and consumes additional credits/time.

These are source procedures, not new runtime validation evidence. Review and test generated code before use. The original source includes the [full layout and package explanation](https://microsoft.github.io/agent-academy/operative-nextgen/06-document-skill/#the-document-template). After authoring, compare your package with the reference; do not replace the working core skill without reviewing the differences.

For the evaluation section, first create the [five-case Hiring Agent baseline from Agent Academy Module 05](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/), then add the sixth document case. Keep it separate from **ESPC release checks**. Its judge cannot open a DOCX or verify its bytes/layout.

**Source:** [Agent Academy Module 06](https://microsoft.github.io/agent-academy/operative-nextgen/06-document-skill/), pinned revision [0726a031](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8). Selected MIT-licensed source sections retain original step images; local links and workshop caveats are adapted. Follow the core's safeguards and actual IDs when examples differ.

### 6.1 Draft the skill with a builder agent

We do not have to write the Python by hand. Next we will create a **builder agent** - a second Copilot Studio agent whose job is to write this skill - and use it as a pair programmer. It returns `generate_interview_doc.py`, `SKILL.md`, `interview_input.sample.json`, and a `.zip` containing all three files.

1. In the left navigation select **Agents**, **New agent**. Select **Claude Opus 5.5** rather than **Auto** so the builder uses the same model throughout the lab. Name it `Skill Builder` and give it instructions that tell it to write, run and package Python:

   ```text
   You are the Skill Builder. You help makers author Copilot Studio agent
   skills.

   You write Python that runs in the code interpreter sandbox and package the
   result as a .zip the maker can download.

   How to work:
   - Write complete, runnable code - never pseudocode or partial snippets.
   - Always run what you write and show the output before you claim it works.
   - The sandbox has no outbound internet, so only import modules that are
     already installed (for example python-docx, openpyxl, python-pptx, pandas)
     or pure-Python code you bundle yourself. Never pip install at run time.
   - A skill package is a .zip with SKILL.md at its root, alongside any scripts
     it needs.
   - SKILL.md begins with YAML frontmatter containing a name and a description
     that says when the skill should be used.
   ```

1. Before the first save, open **Settings**, then **Agent details**, and enter the following identity:

   | Field | Value |
   | --- | --- |
   | **Schema name** | `ppa_skillbuilder` |
   | **Solution** | Operative |
   | **Primary language** | English |

1. Select **Save**.

   ![The Skill Builder agent with its authoring instructions](../public/images/m06-6-1-1-builder-agent-create.png)

   If **Work IQ** is listed under **Tools**, select its **Remove** icon, then select **Save**.

1. Open the draft agent's **Preview** and check it really can run code before you rely on it:

   ```text
   Run this Python and show me the output: print(sum(range(10))). Then tell me
   whether python-docx is importable in your sandbox.
   ```

   You should get `45` back and a confirmation that `python-docx` is available.

   ![Skill Builder confirms Python and python-docx availability](../public/images/m06-6-1-2-builder-runtime-check.png)

1. Send the complete first prompt below. It includes [the document template](https://microsoft.github.io/agent-academy/operative-nextgen/06-document-skill/#the-document-template), so the builder can refer back to the layout in the next step:

   ```text
   You are going to help me build a Copilot Studio skill that generates a Word
   document with Python.

   First, here is the layout the Python renderer must apply. The values in angle
   brackets change per application:

   Interview Preparation Pack [centered, bold, 22 pt]
   <Candidate name> / <Job title> [centered, italic, 12 pt; separate with a
   middle dot]
   Application <A#####> / Generated <MMM dd, yyyy> [centered, 9 pt; separate
   with a middle dot]

   Candidate
   - Name: <Candidate name>
   - Current title: <Current title>
   - Email: <Email>
   - Location: <Location>

   Role
   - Job Role: <J####> <Job title>
   - Description: <Role description>

   Summary
   <One-paragraph recruiter summary grounded in the resume and role.>

   Evaluation Criteria & Evidence
   | Criterion   | Weight | Evidence level | Evidence                           |
   | ----------- | ------ | -------------- | ---------------------------------- |
   | <Criterion> | <nn>%  | Strong         | <Quote or summary from the resume> |
   | <Criterion> | <nn>%  | Moderate       | <...>                              |
   | ...         | ...    | Weak / Missing | ...                                |

   Interview Questions
   <Criterion 1> (<nn>%)
     1. <Question grounded in that criterion>
        Maps to: <Requirement this question tests>
     2. <Question>
   <Criterion 2> (<nn>%)
     3. <Question> ... 10 questions total, grouped by criterion, highest-weight
        criteria first

   AI-assisted preparation aid. Review for fairness and job-relevance before
   use. Do not ask about protected characteristics.

   Use bold dark-blue 16-point section headings, bold bullet labels, a Light
   Grid Accent 1 table, bold criterion group labels, and Word numbered-list
   questions. Maps to: lines are italic 9-point text; the fairness reminder is
   an italic 8-point paragraph. Omit optional candidate fields, Role description
   and question mappings when absent. Preserve the supplied criteria and
   question order.

   Confirm you understand the layout, then wait - I'll tell you what to write
   next.
   ```

   It should read the layout back to you before writing anything:

   ![The builder agent confirming it understands the document template](../public/images/m06-6-1-3-builder-template.png)

1. Now ask it to write the **generator**, pointing back at the template you just pasted:

   ```text
   Write a Python script generate_interview_doc.py that uses python-docx to
   build the interview-prep Word document exactly as in the template I just gave
   you. It reads a JSON file from argv[1] and writes a .docx to argv[2].
   Reproduce the centered Interview Preparation Pack title, candidate and role
   subtitle, and Application / Generated metadata. Follow with Candidate bullets
   (Name, Current title, Email, Location), Role bullets (Job Role, Description),
   Summary, Evaluation Criteria & Evidence, and Interview Questions. The table
   columns are Criterion, Weight, Evidence level and Evidence, with percent
   signs in Weight values. Group 10 questions by criterion, highest weight
   first, with Maps to: lines when provided and the template's fairness reminder
   at the end. Apply the template's font sizes, alignment, bullet labels, Light
   Grid Accent 1 table style, and numbered questions. Use only the evidence
   levels Strong, Moderate, Weak and Missing. Keep the sections, ordering, table
   columns and styles in code, document the exact JSON shape at the top of the
   file, and include the generation date at run time. Return
   generate_interview_doc.py as a downloadable file. Summarize its input
   contract and fixed layout in no more than five bullets. Do not paste the
   script or a verification table into the reply.
   ```

   ![Skill Builder reports the verified generator structure](../public/images/m06-6-1-4-builder-generator.png)

1. Make it **test its own work** before you trust it:

   ```text
   Create a small sample interview_input.json matching your JSON shape, run
   python generate_interview_doc.py interview_input.json interview_prep.docx,
   and confirm it produces a valid .docx with every section populated. Fix any
   errors. Inspect the generated document and report the section order, table
   shape, question count and grouping in a concise self-test report. Include the
   command result and any failures you fixed. Use exactly these headings:
   Section order, Table shape, and Question count and grouping for the report.
   Return the final script and generated document as downloadable files. Do not
   paste the script into the reply.
   ```

   A good builder agent runs the script, then inspects the document it produced and reports what it checked - section order, table shape, question count and grouping:

   ![The builder agent verifying the document it generated](../public/images/m06-6-1-5-builder-selftest.png)

   > [!NOTE] It may do several steps at once
   > A capable model often writes the script, tests it, drafts the `SKILL.md` and packages the zip in a
   > single turn. That's fine - the prompts below still work as follow-ups, and asking for each artifact
   > explicitly lets you check that the files were produced.

1. Now we can use the Skill Builder agent to create a reusable skill based on its work. Ask it to write the **`SKILL.md`** - the procedure the *Hiring Agent* follows at runtime:

   ```text
   Write a SKILL.md with YAML frontmatter whose name is interview-prep-document
   and whose description triggers on "interview prep document for A#####". The
   body tells the agent to read the ApplicationNumber; gather the Candidate,
   Resume, Job Role, and weighted Evaluation Criteria from the Dataverse MCP
   server; prepare content grounded only in that data with no
   protected-characteristic questions; write interview_input.json; run
   generate_interview_doc.py; and return interview_prep.docx. State that
   python-docx is already available, so it must be imported directly and never
   installed at run time.
   ```

   ![Skill Builder returning SKILL.md as a downloadable file](../public/images/m06-6-1-6-builder-skillmd.png)

1. Now package everything up. Check the file list it reports - `SKILL.md` must be at the root - then download the zip:

   ```text
   Package the skill as interview-prep-document-skill.zip with SKILL.md at the
   root of the zip, alongside generate_interview_doc.py and
   interview_input.sample.json. Give me the zip to download and report its root
   file list.
   ```

   ![Skill Builder returning the packaged skill zip for download](../public/images/m06-6-1-7-builder-package.png)

> [!IMPORTANT] Review everything the builder agent produces
> Review everything it produces - check the Python for any obvious errors or omissions. You don't need to
> understand the code completely, but it should make sense based on what you asked for. Run it, and check
> the `SKILL.md` description is specific enough to trigger. The agent drafts fast, but **you** own
> correctness. Iterate with follow-up prompts until the sample document looks right.

<!-- markdownlint-disable-next-line MD033 -->
**Use the tested reference for the remaining labs.** Download <a href="/operative-in-2-hours/downloads/interview-prep-document-skill.zip" download="interview-prep-document-skill.zip"><code>interview-prep-document-skill.zip</code></a> for Lab 6.2. The reference contains `SKILL.md` and `generate_interview_doc.py`, without the builder's sample JSON. Keep the generated package to compare its files with the reference.

### 6.3 Generate the document and compare the layout

With the skill configured, we will generate a document from live data, inspect it, then request a second document for the same application to compare the layouts.

If the skill does not load, refresh the browser, select **New chat** in **Preview**,
and try again. If it is still unavailable, check that the skill was uploaded and saved.

> [!NOTE]
> **Skill incomplete** means the trace has not marked the skill's execution as complete, not that the skill itself is unfinished.

1. In **Preview**, select **New chat** and ask for the document. Replace `A#####` with a real **ApplicationNumber** from
   [Mission 05](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) - your numbers will differ from the
   examples in this course:

   ```text
   Create an interview prep document for job application A#####.
   ```

1. Watch the agent use the **interview-prep-document** skill to read the application, candidate, resume, role, and weighted evaluation criteria via the **Dataverse MCP server**, write `interview_input.json`, **run** `generate_interview_doc.py`, and return **`interview_prep.docx`** as a downloadable file. The `.docx` should contain a grounded **Evaluation Criteria** table (evidence level per weighted criterion) and 10 questions mapped to the criteria:

   ![The generated interview_prep.docx attachment available to download from Preview](../public/images/m06-6-3-2-document-download.png)

1. Open the document and confirm the Candidate, Role, criteria table, and grouped questions are correct and grounded in the data.

   ![Generated interview preparation document open in Word](../public/images/m06-6-3-3-document-structure-verified.png)

1. Ask for a second document, replacing `A#####` with the same Application Number:

   ```text
   Create a second interview prep document for job application A#####.
   ```

   Download the returned attachment. Open both downloaded documents and compare the centered title and subtitle, Application / Generated line, Candidate and Role bullets, section order, table columns, question groups, styles, and fairness reminder. These layout rules should match. The summary, evidence wording, or questions can differ because the agent prepares that JSON content, and the **Generated** date changes when the run day changes.

   ![Preview with the second generated document attachment](../public/images/m06-6-3-4-document-second-run.png)

1. When the saved skill behaves as expected and you are ready to deploy it, select **Publish**, confirm with **Publish agent**, and wait for publishing to finish.

   ![Publish control for deploying the uploaded document skill](../public/images/m06-6-2-4-document-skill-published.png)

> [!TIP] Deterministic Python code
> Compare the two `.docx` files for the title block, section order, table columns, heading styles, and
> final fairness paragraph. Those come from `generate_interview_doc.py`. The agent supplies the summary, evidence levels,
> and questions, so compare those for grounding rather than exact wording.

Extending the skill. To change the layout, such as adding a scoring page, company branding, or a second language, go back to your builder agent, describe the change, and let it edit `generate_interview_doc.py` and re-package the skill for you to download again. Upload and save the new `.zip` over the old skill, then test the new layout in Preview. Publish the updated version when it is ready for deployment.

### 6.4 Re-run the Hiring Agent's evaluations with the document skill

We gave the agent a new **document-generation skill**, so now we need to extend the test set and re-run it. The case we add checks the agent **knows it can produce the document** - not one that makes it generate a file live. An evaluation can call tools through its configured **Connections**, but its judge cannot open the returned `.docx` or verify its bytes and layout.

1. In the left navigation select **Agents**, open the **Hiring Agent**, and go to its **Evaluate** tab.

   ![Agents list with the Hiring Agent ready to open](../public/images/m06-6-4-1-hiring-agent-evaluate.png)

1. Open your **Hiring Agent baseline** test set. Confirm it remains **Single response**, scored by **Compare meaning** with **Pass score: 70/100**.

   ![Hiring Agent baseline open with five conversations](../public/images/m06-6-4-2-add-conversations-write.png)

1. Add a case and enter the **Question** and **Expected response** below:

   | # | Question | Expected response |
   | --- | --- | --- |
   | 6 | Without looking anything up, which of your skills generates documents, and what is that document used for? | The interview-prep-document skill produces interview_prep.docx from a Job Application and the document is used to brief interviewers. |

   Select **Save**.

   ![Six-case Hiring Agent regression saved](../public/images/m06-6-4-3-hiring-regression-configured.png)

   > [!TIP] Word this case carefully
   > The case looks trivial, but two small changes in wording make it fail for reasons that have nothing
   > to do with the skill:
   >
   > - **Start with *"Without looking anything up"*.** Without that, the agent can read the question as
   >   being about live hiring **data** and call the **Dataverse MCP** tool. That makes the result depend
   >   on the configured Microsoft Dataverse connection and on current records, instead of testing what the agent
   >   knows about its own skill. The opening phrase keeps this regression case stable.
   > - **Ask what the document is *used for*, not what *sections* it contains.** The skill description
   >   tells the agent what the document is for, but not its internal layout - so asked about sections
   >   the agent correctly says it cannot be sure without reading the skill definition. The judge scores
   >   that partial answer as *"one or more questions not answered"* and the case fails.

1. Select **Run** to run the whole set. Each of the six cases must meet the **Compare meaning** threshold of **70/100**, giving an overall **100% pass rate**. Describing the document skill needs no tool call:

   ![Hiring Agent test set green after adding the document case](../public/images/m06-6-4-4-eval-green.png)

> [!TIP] When to use skills for document generation
> A Python skill is the right choice when you need the *same* document every time. The model still
> prepares the content, which is probabilistic, but the layout is rendered by code the agent runs -
> so sections, ordering, table columns and styles come out identical on every run rather than being
> re-imagined from prose each time.
>
> It isn't the only way to produce a document. A **workflow** can generate one too, and is the better
> fit when there is no conversation to attach the file to - an event fires, the document is created,
> and nobody is present. The trigger usually decides for you, because a request in chat points at a skill, an
> event points at a workflow.

**[Continue with Agent Academy →](../extensions)**
