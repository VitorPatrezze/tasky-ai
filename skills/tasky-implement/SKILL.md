---
name: tasky-implement
description: Implements a task with a rigorous workflow, ideation sub-agents, and dedicated code review. Use when the user asks to implement a task and wants to be consulted on the approach before execution.
---

# Tasky Implement

This skill provides a structured, multi-step workflow for implementing technical tasks. It ensures architectural alignment, user involvement, and high code quality.

## Objective

Implement a given task while following a rigorous process, guided by the project's reference documents in the workspace root `.agents/` directory.

## Process

1. **Context Gathering**: Read the task description provided by the user. If the task mentions a pre-existing plan (e.g., `.agents/REVIEW_PLAN.md`), read that file immediately. Read the workspace root reference documents (`.agents/tasky-code-reference.md`, `.agents/tasky-project-patterns.md`, `.agents/tasky-code-quality-guidelines.md`) and explore related files.
2. **Ideation**: Invoke a sub-agent (using `.agents/agents/tasky-ideation-agent.md`) to research and compare at least two implementation options: one complex/scalable and one simplistic/fast.
3. **User Discussion**: Present the options and **STOP AND WAIT FOR USER INPUT**. Ensure the plan is agreed upon before proceeding.
4. **Execution**: Invoke a sub-agent (using `.agents/agents/tasky-execution-agent.md`) to execute the confirmed plan. Adhere to `.agents/tasky-code-quality-guidelines.md` and `.agents/tasky-test-patterns.md`.
5. **Review**: Invoke a sub-agent (using `.agents/agents/tasky-review-agent.md`) to analyze the new code against `.agents/tasky-code-review-guidelines.md` and `.agents/tasky-test-patterns.md`. Fix any critical/high issues and repeat the review until it passes.
6. **Final Summary**: Summarize the work, address any remaining review items, and provide a testing guide. If `.agents/REVIEW_PLAN.md` was used, ask the user if it should be deleted.
7. **Reference Update (Optional)**: If the changes impact project standards, update the relevant `.agents/` reference files, possibly using the `tasky-synthesize` skill.
...
- **ALWAYS** adhere to the `.agents/` reference documents.

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Context Gathering
- [ ] Step 2: Ideation
- [ ] Step 3: User Discussion
- [ ] Step 4: Execution
- [ ] Step 5: Review and Feedback Loop
- [ ] Step 6: Final Summary
- [ ] Step 7: Update Reference Documents (Optional)
```

## Rules
- **NEVER** skip a step.
- **NEVER** proceed to execution without user confirmation in Step 3.
- **ALWAYS** perform a code review and respect the feedback loop.
- **ALWAYS** adhere to the `.agents/` reference documents.
- **ALWAYS** suggest at least two implementation plans (one scalable/complex, one fast/simplistic).
