# Field kit

Download these files locally before starting. **Do not import anything before the workshop** unless the facilitator explicitly changes the plan.

| File | Use |
| --- | --- |
| [Operative_3_0_0_0.zip](/downloads/Operative_3_0_0_0.zip) | Import as a Power Platform solution; keep it zipped |
| [job-roles.csv](/downloads/job-roles.csv) | Import five roles first |
| [evaluation-criteria.csv](/downloads/evaluation-criteria.csv) | Import 25 criteria second, with a Job Title lookup |
| [Avery Example resume](/downloads/AVERY%20EXAMPLE%20(FICTITIOUS).pdf) | The single fictional candidate for the core lab |
| [Taylor Testperson resume](/downloads/TAYLOR%20TESTPERSON%20(FICTITIOUS).pdf) | Optional multi-file exercise only |
| [Agent instructions](/downloads/agent-instructions.txt) | Paste into the agent's Instructions |
| [Interview Agent instructions](/downloads/interview-instructions.txt) | Specialist's read-only, fairness, and grounding rules |
| [Delegation description](/downloads/delegation-description.txt) | Paste into the connected agent's Description |
| [resume-intake instructions](/downloads/resume-intake.txt) | Paste into the skill's Instructions field |
| [role-matching instructions](/downloads/role-matching.txt) | Paste into the skill's Instructions field |
| [application-handling instructions](/downloads/application-handling.txt) | Paste into the skill's Instructions field |
| [interview-prep-document-skill.zip](/downloads/interview-prep-document-skill.zip) | Upload this unchanged reference ZIP as a skill in Chapter 6 |
| [Document-routing instructions](/downloads/document-routing.txt) | Append to the Hiring Agent's Instructions |
| [Scheduling instructions](/downloads/scheduling-instructions.txt) | Append to the Interview Agent's Instructions |
| [Reference input JSON](/downloads/interview_input.sample.json) | Optional code-learning example, not your actual application data |
| <a href="/operative-in-2-hours/downloads/interview_prep.sample.docx" download>Reference Word document</a> | Optional example, not proof of your generated result |

The `.txt` files are **field contents**, not uploadable skill bundles. For the three text skills, use **Create from blank** and enter the name/description provided in the lab. Do not upload a `.txt` as `SKILL.md`. The document skill is different: use **Upload a skill** with the supplied ZIP, which contains root-level `SKILL.md` and `generate_interview_doc.py`.

The solution contains the data model and app, **not** a ready-built Hiring Agent, its skills, sample rows, or connections. You create those during the workshop.

Microsoft assets are pinned to the revision in [Credits](./credits), rather than downloaded from a moving `main` branch on the day. The CSVs are unmodified; their role close dates may be in the past. This workshop uses **Active** status, not close date, to select sample roles. Never change business data silently to make a demonstration work.

## Screenshot convention

All **162 original lab images** from Modules **01, 02, 03, 05, 06, and 10** are retained alongside the matching core steps or [optional walkthroughs](./extensions#illustrated-references). They are **reference images from Agent Academy**, not captures of your tenant or proof that this adaptation has been live-tested. Original examples may show different prompts, capabilities, or record counts; follow the workshop text and captions. Preview interfaces and labels can change. If the UI differs, use the expected result and [troubleshooting](./troubleshooting); do not substitute the classic experience.
