# Tasky: Simplified Agent Workflow

Tasky is a streamlined multi-agent implementation framework inspired by GSD (Get Shit Done). It is designed to remove the overhead of managing dozens of context markdown files, focusing instead on rapid execution, user collaboration, and strict requirements tracking—all powered by an AI agent.

## How It Works

Tasky operates through a simple, two-step process using specialized **AI Skills**:

### 1. `tasky-synthesize`
Use this skill once (or whenever major architectural changes occur) to map your entire codebase. 
- **What it does:** It analyzes your project structure, design patterns, business logic, testing conventions, and product requirements.
- **Output:** It creates a set of structured reference documents in the `.ai/` directory:
  - **`tasky-code-reference.md`** — Tech stack, architecture, and project structure overview.
  - **`tasky-test-patterns.md`** — Testing conventions, naming, folder structure, mocks, and coverage expectations.
  - **`tasky-project-patterns.md`** — Design patterns with concrete examples, file locations, and extension guidance.
  - **`tasky-code-review-guidelines.md`** — Review checklist used by the Review Agent to ensure code quality.
  - **`tasky-product-requirements.md`** — Product vision, UX requirements, and feature alignment principles.
  - **`tasky-code-quality-guidelines.md`** — Naming conventions, readability, maintainability, and best practices.

### 2. `tasky-implement <task description>`
Use this skill whenever you want to add a new feature or fix a bug. Give it a clear task description.
- **What it does:** It kicks off a structured, multi-agent pipeline:
  1. **Context & Ideation:** Determines multiple valid paths to solve the problem, complete with drawbacks.
  2. **Discussion:** Forces a discussion with you, asking for input and confirming the best approach before writing a single line of code.
  3. **Execution:** Actually writes the code based on the mutually agreed-upon plan.
  4. **Review:** A review sub-agent checks the new code against your requirements to spot any errors.
  5. **Summary:** Hands you a step-by-step guide on how to test the newly implemented code.

### 3. `tasky-auto-implement <task description>`
Similar to `tasky-implement`, but works entirely autonomously. 
- **What it does:** It skips the user discussion step. It researches the best approach, creates an implementation plan, and executes it immediately without asking for your approval. Use this when you trust the agent to make the right design choices.

### 4. `tasky-review`
Use this skill to review all branch changes compared to the main branch.
- **What it does:** It analyzes your branch changes, checks for alignment with project standards, and suggests a plan for improvements or reference updates.

---

## Installation

The easiest way to install Tasky for **any** AI runtime (Gemini CLI, Cursor, Claude Code, etc.) is through the interactive CLI installer directly from GitHub.

Run the following command in your terminal and select your desired AI tool:
```bash
npx github:VitorPatrezze/tasky-ai
```

This command will automatically install the skills to your tool's configuration folder and set up the necessary agents in your project.

---

### Manual Installation

#### Option A: Gemini CLI / Claude Code
Copy the folders from the `skills/` directory directly into your tool's `skills/` folder:
- **Gemini CLI:** `~/.gemini/skills/`
- **Claude Code:** `~/.claude/skills/`

#### Option B: Other AI Tools (Cursor)
1. **Cursor (`.cursorrules`)**: Copy the `prompts/.cursorrules` file to the root of your project.
2. **Generic AI Agent**: If your tool supports instruction files, copy the `prompts/.cursorrules` content to its primary instruction file (e.g., `CLAUDE.md`).

## Getting Started
Once installed, open any coding project in your IDE and tell your agent:
> `tasky-synthesize`

Let the agent finish mapping. Then, challenge it with a task!
> `tasky-implement: Add a dark mode toggle to the navigation bar`

Or, if you want it to just do the work without asking questions:
> `tasky-auto-implement: Add a dark mode toggle to the navigation bar`
