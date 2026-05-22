---
name: tasky-review
description: Reviews all branch changes compared to the main branch, checking alignment with reference files and suggesting a plan for improvements or reference updates. Use when the user wants to review their current branch work before merging or finalizing.
---

# Tasky Review

This skill provides a structured workflow for reviewing code changes in a branch before merging, ensuring adherence to project standards and proposing improvements.

## Objective

Review all commits and changes in the current branch compared to the `main` branch. Check alignment with `.agents/` reference files and provide a comprehensive plan for fixes, quality improvements, and potential updates to the reference documents.

## Process

1. **Context Gathering**: Read the workspace root reference documents (`.agents/tasky-code-reference.md`, `.agents/tasky-project-patterns.md`, `.agents/tasky-code-quality-guidelines.md`, `.agents/tasky-code-review-guidelines.md`, `.agents/tasky-test-patterns.md`).
2. **Change Analysis**: Execute shell commands (e.g., `git fetch`, `git diff main...HEAD`, `git log main..HEAD`) to identify all modified, added, or deleted files in the current branch compared to `main`.
3. **Code Review**: Invoke a sub-agent (using `.agents/agents/tasky-review-agent.md`) to analyze the code changes for alignment with project patterns and test guidelines.
4. **Web Research**: Invoke a sub-agent to search the web for industry best practices related to the frameworks and design patterns used in the changes.
5. **Improvement Plan**: Synthesize findings into a detailed plan of fixes and naming/quality improvements. **Write this plan to `.agents/REVIEW_PLAN.md`**. If everything is aligned, skip file creation.
6. **Reference Update Suggestion**: Analyze if the branch introduces new patterns that should be documented. Prompt the user to update reference files using `tasky-synthesize` if needed.
7. **Next Steps**: Tell the user they can run `tasky-implement` using the generated `.agents/REVIEW_PLAN.md`.
...
- **ALWAYS** cross-reference changes with the `.agents/` reference documents.

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Context Gathering
- [ ] Step 2: Change Analysis
- [ ] Step 3: Code Review
- [ ] Step 4: Web Research
- [ ] Step 5: Improvement Plan Formulation
- [ ] Step 6: Reference Update Suggestion
```

## Rules
- **ALWAYS** base the review on the diff between the current branch and `main`.
- **ALWAYS** cross-reference changes with the `.agents/` reference documents.
- **MUST** explicitly prompt the user about updating reference files if any new patterns or structural modifications are detected in the branch changes.
