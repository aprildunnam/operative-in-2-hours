# Credits and provenance

## Microsoft Agent Academy {#agent-academy}

This workshop is an independent ESPC26 adaptation of **[Microsoft Agent Academy](https://microsoft.github.io/agent-academy/)**, specifically **[Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/)**. Microsoft and the Agent Academy contributors created the original hiring scenario, solution, sample data/resumes, procedures, and reference screenshots.

The upstream repository is [microsoft/agent-academy](https://github.com/microsoft/agent-academy), licensed under the **MIT License**, copyright **Microsoft Corporation**. The complete notice is retained in this repository's [LICENSE](https://github.com/aprildunnam/operative-in-2-hours/blob/main/LICENSE).

**Reviewed/adapted:** 2026-11-30. **Pinned upstream revision:** [`0726a031369829ebc22938207cc04bab7819c6d8`](https://github.com/microsoft/agent-academy/tree/0726a031369829ebc22938207cc04bab7819c6d8).

| Source path at that revision | Use here |
| --- | --- |
| `docs/operative-nextgen/01-get-started/index.md` | Foundation import and agent identity procedure |
| `docs/operative-nextgen/02-instructions-skills-dataverse-mcp/index.md` | Intake procedure, MCP setup, preview/evaluation concepts |
| `docs/operative-nextgen/05-intake-matching-applications/index.md` | Matching/application procedures and verification scenarios |
| `docs/operative-nextgen/01-get-started/assets/Operative_3_0_0_0.zip` | Unmodified solution in downloads |
| `docs/operative-nextgen/01-get-started/assets/sample-data/*.csv` | Two unmodified seed files in downloads |
| `docs/operative/test-data/resumes/AVERY EXAMPLE (FICTITIOUS).pdf` | Unmodified core fictional resume |
| `docs/operative/test-data/resumes/TAYLOR TESTPERSON (FICTITIOUS).pdf` | Unmodified optional fictional resume |
| `docs/operative-nextgen/{01-get-started,02-instructions-skills-dataverse-mcp,05-intake-matching-applications}/assets/*.png` | All 95 images referenced by the three original labs, unmodified with original filenames retained |

## What changed {#what-changed}

- Reorganized selected content into a **105-minute core** and separate extensions; original published time was 155 minutes.
- Kept attendee-performed solution import, publishing of customizations, both CSV imports, three skills, and live record verification.
- Reduced the core to Avery, one confirmed role/application, one repeat-intake check, and one not-found check.
- Removed promises of an Interview Agent from the workshop's agent instructions; no hidden dependency on Missions 03–04.
- Supplied copy/paste procedures and scoped descriptions rather than lengthy in-room authoring.
- Added missing/ambiguous name/email and multiple-Candidate-match stop conditions to intake.
- Bounded generated-number re-reads and clarified timeout/partial-write reporting and no blind write retries.
- Clarified that sample matching uses Active status, not a Close Date cutoff, and stops on invalid/missing criteria weights.
- Added Candidate/Resume relationship verification before application creation.
- Added fictional-use, untrusted-document, protected-characteristic, and human-decision boundaries. These do not replace production governance or the original safety mission.
- Moved saved evaluations, multi-file intake, and additional experiments out of the protected core. No claim is made of completing the full course or earning its badge.
- Retained every original lab image: **33** from Mission 01, **35** from Mission 02, and **27** from Mission 05. Images accompany their corresponding core steps or optional walkthroughs, with differences in prompts, capabilities, and record counts labeled.

The downloadable skill instruction `.txt` files are **adapted**, not byte-identical upstream assets. The solution, CSVs, PDFs, and reference screenshots are unmodified. Screenshot dates and tenant state are those of the source; they are not new validation evidence.

## ESPC branding {#espc-branding}

The visual reference is the user-supplied **IESPC26_SpeakerPPT_TemplateB_Blank.pptx**. The workshop uses its dark navy/cyan/white visual language, green highlights, and Arial-compatible typography. The homepage reuses the supplied content-slide background (`ppt/media/image4.jpg`), including its ESPC/Amsterdam26 footer.

The original PowerPoint file, speaker portraits, and closing slide are **not republished or modified**. This workshop does not claim ESPC or Microsoft endorsement.

**ESPC names, logos, and supplied event artwork remain the property of their respective owners and are not licensed by this repository's MIT notice.** The background is included only for this ESPC workshop context. Remove or replace it when adapting for another event; obtain the rights needed for your own use.

## Keep learning {#keep-learning}

Start or continue the [complete Operative NextGen course](https://microsoft.github.io/agent-academy/operative-nextgen/). For fundamentals, use [Recruit NextGen](https://microsoft.github.io/agent-academy/recruit-nextgen/). Follow each original mission's prerequisites when rejoining: this shortened workshop intentionally leaves some original steps unfinished.
