---
name: tasky-analyse
description: Helps analyze a codebase topic or debug an issue by providing structured explanations without implementing changes.
---

# Tasky Analyse

This skill helps users get a comprehensible explanation about some process or topic in the codebase or debug something, by utilizing a specialized analysis agent. It ensures the analysis is grounded in the project's documented architecture and patterns.

## Objective

Analyze a codebase topic, map an execution flow, or pinpoint a bug's root cause, delivering a clear report without attempting to implement a fix.

## Process

1. **Context Gathering & Brief Creation**: 
   - Clarify the user's intent: do they want an explanation of a codebase topic, or do they want to debug an issue?
   - Read relevant workspace reference documents (e.g., `.agents/tasky-code-reference.md`, `.agents/tasky-project-patterns.md`) to understand the broader context.
   - Create a concise brief for the analysis.

2. **Analysis**: 
   - Invoke the sub-agent `tasky-analysis-agent` (using `.agents/agents/tasky-analysis-agent.md`), passing the brief created in the previous step. 
   - The agent will perform the analysis and return a structured report as per its internal instructions.

3. **User Decision**: 
   - Present the agent's structured analysis to the user.
   - **STOP AND WAIT FOR USER INPUT**. 
   - The user might want to drill down further, ask for clarifications, or act upon the discoveries (e.g., implementing a fix).

4. **Next Steps (Optional)**: 
   - If the user decides to implement a fix or a feature based on the analysis, use the `tasky-auto-implement` or `tasky-implement` skill to proceed.

## Task Progress Checklist

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Context Gathering & Brief Creation
- [ ] Step 2: Analysis (Invoke tasky-analysis-agent)
- [ ] Step 3: User Decision (Stop and wait)
- [ ] Step 4: Next Steps (Optional)
```

## Rules
- **NEVER** attempt to implement changes or fixes during this skill's execution.
- **ALWAYS** ground the analysis in the project's `.agents/` reference documents.
- **ALWAYS** stop and wait for the user's decision after presenting the analysis.
