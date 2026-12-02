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
| `docs/operative-nextgen/11-publish-and-monitor/index.md` | Evaluation, live tool evidence, versioning, publication; optional channels and monitoring |
| `docs/operative-nextgen/10-work-iq-scheduling/index.md` | Optional course reference only |
| `docs/operative-nextgen/06-document-skill/interview-prep-document-skill.zip` | Unmodified reference Python skill ZIP |
| `docs/operative-nextgen/06-document-skill/skill/interview_input.sample.json` and `skill/interview_prep.sample.docx` | Unmodified optional input/output examples |
| `docs/operative-nextgen/01-get-started/assets/Operative_3_0_0_0.zip` | Unmodified solution in downloads |
| `docs/operative-nextgen/01-get-started/assets/sample-data/*.csv` | Two unmodified seed files in downloads |
| `docs/operative/test-data/resumes/AVERY EXAMPLE (FICTITIOUS).pdf` | Unmodified core fictional resume |
| `docs/operative/test-data/resumes/TAYLOR TESTPERSON (FICTITIOUS).pdf` | Unmodified optional fictional resume |
| `docs/operative-nextgen/{01-get-started,02-instructions-skills-dataverse-mcp,03-connected-agent,05-intake-matching-applications,06-document-skill,10-work-iq-scheduling,11-publish-and-monitor}/assets/*.png` | All 194 referenced images, unmodified with original filenames retained |

## Adaptation notes {#adaptation-notes}

The five core workshop chapters draw on **Modules 1, 2, 3, and 5**, with **Modules 6 and 11** available as optional document-generation and evaluation and publishing labs. Attendees import the solution and data and create both agents. Optional Lab 6 installs the reference Python skill; the optional evaluation lab adds a two-case release evaluation set.

The text procedures add explicit handling for ambiguous identity, failed or timed-out writes, generated-number reads, invalid criteria weights, and application relationships. Matching uses the sample roles' **Active** status. Fictional-use, privacy, fairness, untrusted-content, and human-confirmation boundaries apply throughout.

The optional workshop evaluation uses the **Hiring Agent's User connection**, rather than the original Module 11 specialist/Work IQ example. Actual role IDs replace fixed source examples. Evaluation grades and actual tool traces provide different evidence.

All **194 source images** are retained across the workshop and optional illustrated references: **33 + 35 + 33 + 27 + 18 + 16 + 32** from Modules 01, 02, 03, 05, 06, 10, and 11. The optional Module 10 material is separate from the workshop. Captions identify differences in prompts, agent identities, and case counts. Field-location images are reused where necessary.

The downloadable instruction `.txt` files are **adapted**, not byte-identical upstream assets. The solution, CSVs, PDFs, reference skill ZIP, JSON/DOCX examples, and screenshots are unmodified. Optional reference walkthroughs contain selected licensed source sections with local links and workshop caveats. Screenshot dates and tenant state are those of the source; they are not new validation evidence.

## ESPC branding {#espc-branding}

The visual reference is the user-supplied **IESPC26_SpeakerPPT_TemplateB_Blank.pptx**. The workshop uses its dark navy/cyan/white visual language, green highlights, and Arial-compatible typography. The homepage reuses the supplied content-slide background (`ppt/media/image4.jpg`), including its ESPC/Amsterdam26 footer.

The original PowerPoint file, speaker portraits, and closing slide are **not republished or modified**. This workshop does not claim ESPC or Microsoft endorsement.

**ESPC names, logos, and supplied event artwork remain the property of their respective owners and are not licensed by this repository's MIT notice.** The background is included only for this ESPC workshop context. Remove or replace it when adapting for another event; obtain the rights needed for your own use.

## Keep learning {#keep-learning}

Start or continue the [complete Operative NextGen course](https://microsoft.github.io/agent-academy/operative-nextgen/). For fundamentals, use [Recruit NextGen](https://microsoft.github.io/agent-academy/recruit-nextgen/). Follow each original mission's prerequisites when rejoining: this shortened workshop intentionally leaves some original steps unfinished.
