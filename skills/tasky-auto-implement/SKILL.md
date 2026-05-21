---
name: tasky-auto-implement
description: Implements a task autonomously with ideation sub-agents and dedicated code review. Use when the user asks to implement a feature or fix a bug autonomously without further input.
---

# Tasky Auto-Implement

This skill provides a structured, autonomous workflow for implementing technical tasks. It is optimized for speed and reliability, making independent technical decisions.

## Objective

Implement a given task autonomously while following a rigorous process, guided by the project's reference documents in the workspace root `.ai/` directory.

## Process

1. **Context Gathering**: Read the task description provided by the user. If the task mentions a pre-existing plan (e.g., `.ai/REVIEW_PLAN.md`), read that file immediately. Read the workspace root reference documents (`.ai/tasky-code-reference.md`, `.ai/tasky-project-patterns.md`, `.ai/tasky-code-quality-guidelines.md`, `.ai/tasky-product-requirements.md`) and explore related files.
2. **Ideation & Planning**: Invoke a sub-agent (using `.ai/agents/tasky-ideation-agent.md`) to research and compare implementation options. The sub-agent must autonomously select the best approach and formulate a plan. If a plan like `.ai/REVIEW_PLAN.md` was provided, strictly convert it into an execution checklist.
3. **Execution**: Invoke a sub-agent (using `.ai/agents/tasky-execution-agent.md`) to execute the plan. Adhere to `.ai/tasky-code-quality-guidelines.md` and `.ai/tasky-test-patterns.md`.
4. **Review**: Invoke a sub-agent (using `.ai/agents/tasky-review-agent.md`) to analyze the new code against `.ai/tasky-code-review-guidelines.md` and `.ai/tasky-test-patterns.md`. Fix any issues and repeat the review until it passes.
5. **Final Summary**: Summarize the work and provide a testing guide. If `.ai/REVIEW_PLAN.md` was used, ask the user if it should be deleted.
6. **Reference Update (Optional)**: If the changes impact project standards, update the relevant `.ai/` reference files, possibly using the `tasky-synthesize` skill.

## Task Progress Checklist

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Context Gathering
- [ ] Step 2: Ideation & Planning
- [ ] Step 3: Execution
- [ ] Step 4: Review and Feedback Loop
- [ ] Step 5: Final Summary
- [ ] Step 6: Update Reference Documents (Optional)
```

## Rules
- **NEVER** skip a step.
- **NEVER** ask for user confirmation in Step 2.
- **ALWAYS** perform a code review and respect the feedback loop.
- **ALWAYS** adhere to the `.ai/` reference documents.
