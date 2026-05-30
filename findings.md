# Findings

*Track research, discoveries, and constraints here.*

## Discovery Phase Answers
- **Testing Context**: Generate API and Web Application test cases (both Functional and Non-functional).
- **Input Mechanism**: Jira requirements passed via copy-paste or chat inputs.
- **Local LLM Infrastructure**: Support for multiple API configurations including Ollama API, LM Studio API, Grok API, OpenAI, Claude API, and Gemini API via a settings window.
*(Note: I checked the directory for the `design` folder you mentioned, but it currently does not exist in the workspace. If you have specific design configurations, please provide them or upload the folder!)*
- **Generator Tech Stack**: TypeScript-based Node.js application (Backend) with a React + TypeScript frontend.
- **Project Constraints**: Output format must match a "Jira format" test case structure.

## Constraints Identified
- **Protocol 0 Active:** Strict halt on any script execution or code writing. No code can be produced until the discovery questions are fully answered and the `task_plan.md` has an approved Blueprint.


Python virtual environment setup

S C:\AI Practice\Project_05_Python> python -m venv venv
PS C:\AI Practice\Project_05_Python> venv\Scripts\activate
(venv) PS C:\AI Practice\Project_05_Python> python --version                                                                   
Python 3.14.5

For Installing Cloude code in terminal
npm install -g @anthropic-ai/claude-code

for installing opencode in terminal 
npm i -g opencode-ai  
