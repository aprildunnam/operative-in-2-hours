# Troubleshooting

Start with the **environment picker**. Copilot Studio, Solutions, the connection, and Hiring Hub must all refer to the same environment. Never fix an access problem by switching to a production environment.

| Symptom | Check and recovery |
| --- | --- |
| No Agent/Workflow cards or no Skills section | Confirm you are at `copilotstudio.preview.microsoft.com` with the Microsoft Copilot harness. Some screens still say GitHub Copilot harness. Classic topics are not a substitute. Ask the facilitator if access has not rolled out. |
| Claude Opus 5.5 is missing | Ask the facilitator to resolve model availability. Do not claim a different model will behave identically; rehearse that choice separately. |
| Solution import is slow | Inspect the import job status. Wait for success; do not start a duplicate import. If it is taking longer than expected, notify the facilitator. |
| Solution import fails | Open the import error details/log. Check Dataverse exists, your security role, and any reported dependencies. Ask an administrator to resolve the actual error; do not strip dependencies or change tenant settings blindly. |
| Hiring Hub will not open | Confirm customizations were published and you have app access plus table privileges. Check the same environment and sign-in identity. |
| Zero or fewer than five roles | Check the CSV import job and field mappings in Hiring Hub. Import completion is asynchronous. Do not re-import before checking whether rows already exist. |
| Criteria have no role or the wrong role | Job Roles must be imported first. Map the Job Role lookup to **Job Title**, not a generated number. Correct only the affected workshop rows; do not import 25 more rows over an unresolved job. |
| More than 5 roles / 25 criteria | Likely repeated imports or pre-existing data. Identify your rows and resolve duplicates with the facilitator. Do not bulk-delete a shared table. |
| Dataverse MCP is not in the catalog | Ask the environment administrator to check [MCP availability/settings](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp) and organizational policy. An agent instruction cannot enable a disabled server. |
| MCP permission denied | Hiring Agent uses **User** authentication; Interview Agent uses the controlled **Maker** connection. Check the correct identity/environment, Dataverse privileges, and the specific disabled action. Do not enable all tools to bypass the problem. |
| Interview Agent not in connection picker | Confirm the same environment, **Allow other agents to connect**, and successful specialist publication. Save alone is insufficient. |
| Delegation cannot read data or asks for a nonexistent Allow button | Connected agents cannot render the normal User consent card in this source experience. Check the specialist's **Maker** connection and three read-only actions; do not broaden writes or share an unrestricted maker identity. |
| Document request routes to Interview Agent | Keep the exact local `interview-prep-document` skill installed, append the supplied routing rules, and use the narrow delegation description that excludes documents. Save and start a fresh Hiring Agent chat. |
| Document ZIP is rejected | Upload the unchanged supplied ZIP, not the solution ZIP or a nested folder. It contains root-level `SKILL.md` and `generate_interview_doc.py`. |
| Python/document generation fails | Read the actual runtime error. No local Python is needed, and the agent runtime cannot install network packages. If `python-docx` or the skill is unavailable, stop; use the reference DOCX only as a labeled example. A chat answer is not a generated attachment. |
| Evaluate requires an initial publication | Use **Build → Save → Publish → Publish agent** within Studio to initialize the agent, without adding a channel or sharing it. Then create/run the evaluation set and return to the final publication after both cases pass. |
| Live evaluation cannot read Dataverse | Open the set's **Connections** and bind **Microsoft Dataverse** to the Hiring Agent's existing **User** connection. The workshop set does not use a Work IQ binding or the specialist's Maker identity. |
| Live case returns the wrong role | Replace the placeholder in both Question and Expected response with your actual Developer role number. The source screenshot's J1001 is not your test fixture. Verify intentionally changed data before updating the expected values. |
| Evaluation passes without a tool read | Open the live-data case details and conversation trace. Require an actual Dataverse read and matching values; a grade alone is insufficient. Investigate before publishing. |
| Evaluation fails or is still running | Read the actual response and explanation, correct the cause, and rerun both cases. Keep publication pending rather than lowering the threshold or claiming success. |
| Publish fails | Read the publication error and confirm save status, environment, and publishing permission. A saved draft or an evaluation result is not successful publication. |
| No activity in Monitor | Preview chats do not appear in Monitor. Complete the optional published-channel exercise first; new activity can take up to 30 minutes to appear. |
| Specialist changes not active | Save and republish the Interview Agent, then start a new Preview conversation. |
| Chat lists jobs without a tool call | Remove **Search all websites**, save, and start **New chat**. Ask explicitly for Dataverse roles. A fluent response without a live call does not pass the checkpoint. |
| The new skill does not load | Confirm its name, specific description, and saved instructions. Save the agent, refresh the browser, then start **New chat**. “Skill incomplete” in a trace alone does not mean the authored skill is incomplete. |
| Table is clipped in Preview | Open **History**, then the corresponding **Completed** Preview conversation. Match the prompt and result before using it as evidence. |
| Candidate is duplicated | Stop repeated intake. Inspect the extracted email, exact lookup filter, and existing matches. Correct the procedure before retrying; record which test rows were created. |
| Resume summary is too long | The supplied skill permits one retry only for a rejected generated cover-letter summary. It must not truncate names/emails or claim the rejected row was saved. |
| A tool times out during a write | Stop. Inspect Hiring Hub for a committed row before retrying. Do not assume a timeout means “nothing happened.” |
| Matching returns no roles | The unchanged sample CSVs have fixed close dates that can expire. Workshop matching uses **Active** status. Check the actual query; do not silently change the dates or use public job boards. |
| Missing criteria or weight total not 100 | Fix the sample-data mapping/import. Do not let the agent invent missing criteria, normalize arbitrary weights, or score incomplete data. |
| Application number is blank or malformed | Do not fill `ppa_applicationnumber` yourself. It is Dataverse-managed. Inspect the saved row after the procedure's bounded re-reads; do not create another application just to obtain a number. |
| Agent runs out of credits | Tell the facilitator. Repeated retries and evaluations also consume capacity. Follow the paired/observer recovery plan rather than promising a free alternative. |

## What to report

Give the facilitator the chapter, environment name, failing action, exact error text, relevant import job or tool-call status, and which rows actually exist. **Never share passwords, tokens, real resumes, or sensitive tenant screenshots in a public GitHub issue.**

## Leave your environment tidy {#cleanup}

Keep the environment if you plan to continue Agent Academy. Otherwise, follow your organization's retention policy:

1. Identify the exact test records you created by their real numbers.
1. In Hiring Hub, remove only your test Job Applications, then test Resumes, then test Candidates, respecting relationship constraints.
1. If retiring the agents, locate **your workshop Hiring Agent and Interview Agent** and use their delete commands only after confirming you no longer need them.
1. Remove workshop-only connections only if no other app or agent uses them.

Do not delete a shared environment, bulk-remove other people's records, or delete the Operative solution casually: removing an unmanaged solution is not a reliable way to remove all its components or data. Ask your environment administrator if full teardown is needed.
