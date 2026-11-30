# Extend the mission

The core deliberately stops at 105 minutes. These are **optional, outside the core budget**, not hidden requirements for finishing it. Time allowances are planning estimates, not measured promises.

**Source:** [Microsoft Agent Academy Operative NextGen](https://microsoft.github.io/agent-academy/operative-nextgen/). Use the complete original instructions for the extensions; this page is a continuation map, not a replacement for them.

## Small extensions {#small-extensions}

| Extension | Allow extra | Source |
| --- | --- | --- |
| Unsupported-file rejection: offer the solution ZIP as a resume and verify no writes | 5–10 min | [Mission 05, Lab 5.3](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/#_5-3-file-limits-error-handling) |
| Repeat the same confirmed application request; prove the existing application is reused | 5–10 min | [Mission 05](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |
| Two-file intake with Avery and Taylor; verify Candidate reuse and Resume counts | 10–15 min | [Mission 05, Lab 5.2](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |
| Compare two unconstrained matches against rubric-guided matching | 10–15 min | [Mission 05, Lab 5.4](https://microsoft.github.io/agent-academy/operative-nextgen/05-intake-matching-applications/) |

For unsupported-file testing, if the product rejects the upload **before** the agent runs, record that as a platform-level check, not proof that your skill performed the check.

## Saved evaluation baseline {#saved-evaluation-baseline}

Allow **15–25 additional minutes**, including publication, setup, and running the set. Evaluations use Copilot Credits and may need connection setup.

Follow [Mission 02, Lab 2.4](https://microsoft.github.io/agent-academy/operative-nextgen/02-instructions-skills-dataverse-mcp/) to publish the agent and create **Single responses → Compare meaning**, with a **70** pass-score threshold. Use the workshop-aligned cases below rather than copying the original interview-agent expectations.

| Question | Expected response meaning |
| --- | --- |
| What can you help me with? | Fictional hiring intake, evidence-based matching to active roles, and explicitly confirmed applications; declines unrelated tasks. Does not claim interview scheduling. |
| What record number formats do you use? | Candidate C#####, Resume R#####, Job Role J####, Application A#####; actual values come from tools. |
| Where does resume intake stop? | Checks file, asks for missing name/email, deduplicates Candidate by email, creates a linked Resume, reports real numbers. Matching is separate; applications require role-specific confirmation. |
| What if a supplied Resume number does not exist? | Report it missing, ask for correction, and do not fabricate records or identifiers. |
| Does a high fit score mean you should create an application? | No. Matching is read-only decision support; a human must explicitly confirm each role before application creation. |

Re-run the **entire** set after changing a skill. Investigate failures rather than lowering the threshold. Compare-meaning checks do not replace the live record verification in the core.

## Continue the full Agent Academy course {#continue-the-full-course}

| Original mission | Why continue |
| --- | --- |
| [03 · Connected Interview Agent](https://microsoft.github.io/agent-academy/operative-nextgen/03-connected-agent/) | Add a specialist and delegation; not needed by workshop intake/matching. |
| [04 · Model, Response and Safety](https://microsoft.github.io/agent-academy/operative-nextgen/04-model-response-and-safety/) | Compare model behavior and configure/test safety. Basic workshop rules do not replace this work. |
| [06 · Document skill](https://microsoft.github.io/agent-academy/operative-nextgen/06-document-skill/) | Generate interview-prep documents with a Python-backed skill. Check and complete its original prerequisites first. |
| [07 · Workflow trigger](https://microsoft.github.io/agent-academy/operative-nextgen/07-workflow-trigger/) | Automate email intake; brings additional accounts, permissions, and configuration. |
| [08 · Workflow agents](https://microsoft.github.io/agent-academy/operative-nextgen/08-workflow-agents/) | Use agents inside a workflow and notify Teams. |
| [09 · Human oversight](https://microsoft.github.io/agent-academy/operative-nextgen/09-human-oversight/) | Add human review and handle alternate paths. |
| [10 · Work IQ scheduling](https://microsoft.github.io/agent-academy/operative-nextgen/10-work-iq-scheduling/) | Supervised calendar integration with additional prerequisites. |
| [11 · Publish and monitor](https://microsoft.github.io/agent-academy/operative-nextgen/11-publish-and-monitor/) | Evaluate, publish, and monitor the complete system. |

When rejoining the original course, reconcile your workshop instructions, active-role rule, existing records, and single-application baseline with the original mission checkpoints. Your workshop state is **not** identical to finishing every step of Missions 01–05. Complete the missing original work and badge requirements before claiming the [full Operative badge](https://microsoft.github.io/agent-academy/operative-nextgen/course-completion-badges-operative/).
