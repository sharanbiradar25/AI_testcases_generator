# Task Plan & Blueprint

## Blueprint
### Architecture
- **Frontend**: React + TypeScript Application (e.g. via Vite). Includes:
  - Input section (chat/text area) for pasting Jira requirements.
  - "Settings" UI layer to configure API Keys, models, and endpoints for Ollama, LM Studio, Grok, OpenAI, Claude, and Gemini.
  - Output display for formatted (Functional/Non-Functional/API/Web) test cases.
- **Backend**: Node.js + TypeScript Application (e.g. Express/Fastify). Includes:
  - Routing mechanism handling LLM payload standardization.
  - Provider integration to interface with local (Ollama/LM Studio) and cloud (OpenAI/Claude/Grok/Gemini) AI.
  - System Prompt engine ensuring generation respects the strict "Jira format".

### Execution Phases
1. **Phase 1: Project Initialization & Scaffold**
   - Initialize monorepo or standard frontend/backend folders.
   - Setup Node.js backend with TypeScript.
   - Setup React frontend with Vite & TypeScript + basic styling layer (CSS).
2. **Phase 2: Core Configurations & Settings**
   - Develop the Settings Modal UI.
   - Implement logic to store and retrieve these API configurations securely for local use.
3. **Phase 3: Prompt Engineering & Generic LLM Access**
   - Build a unified backend service to call chosen LLMs based on configuration.
   - Engineer prompts for Jira-formatted Functional/Non-Functional/API test cases.
4. **Phase 4: Input & Content Generation**
   - Hook up frontend input to backend services.
   - Render markdown/structured UI displaying the final test cases.

## Goals
- [x] Understand the requirements and constraints of the Local Testcase Generator.
- [x] Formulate a detailed blueprint.
- [x] Gain user approval for the blueprint.

## Checklists
- [x] Initialize documentation files (`task_plan.md`, `findings.md`, `progress.md`, `context.md`).
- [x] Conduct discovery phase and ask questions.
- [x] Draft initial blueprint based on answers.
- [x] Receive blueprint approval.
