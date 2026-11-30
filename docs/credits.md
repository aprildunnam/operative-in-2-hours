# Credits and provenance

## Microsoft Agent Academy {#agent-academy}

This workshop is an independent ESPC26 adaptation of **[Microsoft Agent Academy](https://microsoft.github.io/agent-academy/)**, specifically **[Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/)**. Microsoft and the Agent Academy contributors created the original hiring scenario, solution, sample data/resumes, procedures, and reference screenshots.

The upstream repository is [microsoft/agent-academy](https://github.com/microsoft/agent-academy), licensed under the **MIT License**, copyright **Microsoft Corporation**. The complete notice is retained in this repository's [LICENSE](https://github.com/aprildunnam/operative-in-2-hours/blob/main/LICENSE).

**Reviewed/adapted:** 2026-11-30. **Pinned upstream revision:** [`0726a031369829ebc22938207cc04bab7819c6d8`](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8).

| Source path at that revision | Use here |
| --- | --- |
| `docs/operative-nextgen/01-get-started/index.md` | Foundation import and agent identity procedure |
| `docs/operative-nextgen/02-instructions-skills-dataverse-mcp/index.md` | Intake procedure, MCP setup, preview/evaluation concepts |
| `docs/operative-nextgen/03-connected-agent/index.md` | Published specialist, Maker read-only connection, delegation |
| `docs/operative-nextgen/05-intake-matching-applications/index.md` | Matching/application procedures and verification scenarios |
| `docs/operative-nextgen/06-document-skill/index.md` | Reference-skill lane, routing, document generation; optional full authoring |
| `docs/operative-nextgen/10-work-iq-scheduling/index.md` | People/Calendar configuration, supervised internal scheduling |
| `docs/operative-nextgen/06-document-skill/interview-prep-document-skill.zip` | Unmodified reference Python skill ZIP |
| `docs/operative-nextgen/06-document-skill/skill/interview_input.sample.json` and `skill/interview_prep.sample.docx` | Unmodified optional input/output examples |
| `docs/operative-nextgen/01-get-started/assets/Operative_3_0_0_0.zip` | Unmodified solution in downloads |
| `docs/operative-nextgen/01-get-started/assets/sample-data/*.csv` | Two unmodified seed files in downloads |
| `docs/operative/test-data/resumes/AVERY EXAMPLE (FICTITIOUS).pdf` | Unmodified core fictional resume |
| `docs/operative/test-data/resumes/TAYLOR TESTPERSON (FICTITIOUS).pdf` | Unmodified optional fictional resume |
| `docs/operative-nextgen/{01-get-started,02-instructions-skills-dataverse-mcp,03-connected-agent,05-intake-matching-applications,06-document-skill,10-work-iq-scheduling}/assets/*.png` | All 162 images referenced by the six original labs, unmodified with original filenames retained |

## What changed {#what-changed}

- Reorganized six modules into seven chapters with a **105-minute target**, versus the original **275 minutes**. The target is aggressive and not classroom-timed.
- Kept attendee-performed solution import, publication of customizations, both CSV imports, two agents, three text skills, and one uploaded Python skill.
- Reduced the core to one delegated briefing, Avery intake, one weighted match, one confirmed application, one Word document, and one confirmed internal test meeting.
- Removed repeat intake, not-found, repeated Power Apps record checks, saved evaluations, extra document/calendar runs, and Skill Builder authoring from the core.
- Used Module 6's explicitly supported reference ZIP instead of authoring Python in-session.
- Configured the final narrow delegation description upfront; kept document generation local and calendar consent in the specialist's own Preview.
- Added essential read-only, fairness, privacy, and untrusted-content instructions where the full Module 4 exercises are omitted.
- Disclosed the specialist Maker-connection permission boundary and new Work IQ/internal test-mailbox prerequisites.
- Supplied copy/paste procedures and scoped descriptions rather than lengthy in-room authoring.
- Added missing/ambiguous name/email and multiple-Candidate-match stop conditions to intake.
- Bounded generated-number re-reads and clarified timeout/partial-write reporting and no blind write retries.
- Clarified that sample matching uses Active status, not a Close Date cutoff, and stops on invalid/missing criteria weights.
- Added Candidate/Resume relationship verification before application creation.
- Added fictional-use, untrusted-document, protected-characteristic, and human-decision boundaries. These do not replace production governance or the original safety mission.
- Moved saved evaluations, multi-file intake, and additional experiments out of the protected core. No claim is made of completing the full course or earning its badge.
- Retained every original lab image: **33 + 35 + 33 + 27 + 18 + 16 = 162** across Modules 01, 02, 03, 05, 06, and 10. Images accompany corresponding core steps or optional walkthroughs; differences are labeled. Some existing field-location images are reused when the source has no separate screenshot for the shortened step.

The downloadable instruction `.txt` files are **adapted**, not byte-identical upstream assets. The solution, CSVs, PDFs, reference skill ZIP, JSON/DOCX examples, and screenshots are unmodified. Optional reference walkthroughs contain selected licensed source sections with local links and workshop caveats. Screenshot dates and tenant state are those of the source; they are not new validation evidence.

## ESPC branding {#espc-branding}

The visual reference is the user-supplied **IESPC26_SpeakerPPT_TemplateB_Blank.pptx**. The workshop uses its dark navy/cyan/white visual language, green highlights, and Arial-compatible typography. The homepage reuses the supplied content-slide background (`ppt/media/image4.jpg`), including its ESPC/Amsterdam26 footer.

The original PowerPoint file, speaker portraits, and closing slide are **not republished or modified**. This workshop does not claim ESPC or Microsoft endorsement.

**ESPC names, logos, and supplied event artwork remain the property of their respective owners and are not licensed by this repository's MIT notice.** The background is included only for this ESPC workshop context. Remove or replace it when adapting for another event; obtain the rights needed for your own use.

## Keep learning {#keep-learning}

Start or continue the [complete Operative NextGen course](https://microsoft.github.io/agent-academy/operative-nextgen/). For fundamentals, use [Recruit NextGen](https://microsoft.github.io/agent-academy/recruit-nextgen/). Follow each original mission's prerequisites when rejoining: this shortened workshop intentionally leaves some original steps unfinished.
