# AI usage log

## Purpose and scope

This log distinguishes the project history previously recorded by the developer from the AI assistance directly observed during the documentation update on 15 December 2026. The earlier project log described use of ChatGPT and Antigravity IDE during implementation. Original Antigravity prompts and a detailed per-change audit trail were not available in this workspace, so the earlier descriptions below are retained as the developer's prior account, not independently verified session transcripts.

## Earlier project usage — developer-recorded account

The prior project log states that ChatGPT assisted with planning, requirements, debugging explanations, and documentation, and that Antigravity IDE assisted with setup, code generation/modification, debugging, and testing across Tasks 1–6. It identifies relevant areas as homepage/components, search/filtering, details and booking, testing/accessibility, and documentation. Exact prompts, accepted/rejected suggestions, and a commit-level attribution were not present in the available project files.

## This documentation update — directly observed

| Tool | Prompt/task | Assistance received | What was accepted or changed | How the result was checked |
|---|---|---|---|---|
| ChatGPT (Codex) | User requested a complete documentation audit/update based on actual source; specifically asked to preserve six COTPOT tasks, add Task 3/4, update README, testing evidence, AI log, and image credits; run build, Node tests, and lint. | Inspected source, routes, package metadata, contexts, utility tests, current assessment documentation, screenshot inventory, and Git remote; drafted documentation reflecting observed code and explicit evidence limits. | README and Markdown task notes were updated/created. No application source code was changed. Existing test/browser results were not presented as newly run. | Ran `npm.cmd run build`, `node.exe --test`, and `npm.cmd run lint`; results are recorded in Task 5. Reviewed documentation references and asset inventory after edits. |
| Antigravity IDE | Not used during this documentation-update session. | No assistance received in this session. | No new Antigravity-generated material accepted during this session. The earlier project use remains the developer's recorded account above. | No current-session Antigravity check occurred. |

## README and final evidence documentation refresh - 15 December 2026

| Tool | Prompt/task | Assistance received | What was accepted or changed | How the result was checked |
|---|---|---|---|---|
| ChatGPT (Codex) | User requested a recruiter-friendly README, review of all six task documentation sets and 72 final screenshots, accurate feature/limitation statements, and build/test/lint/diff verification. | Inspected the current source components, routes, package scripts, documentation, image-credit notes, screenshot inventories, and existing QA results. Drafted README content and refreshed stale screenshot references in task notes, walkthrough, and final report. | Documentation only was edited. No application source code, historical screenshots, or original wireframes were changed. The Task 6 report exports were kept synchronized with the Markdown update. | Verified README image/document links against files, ran build, `node --test`, lint, and `git diff --check`; checked source paths were not modified. |

## Human review and responsibility

AI assistance contributed to this documentation update; the resulting text was not written entirely independently. The developer remains responsible for reviewing the descriptions, confirming earlier project-history statements, capturing any missing browser evidence, and ensuring the submitted report and exported files match assessment requirements.
