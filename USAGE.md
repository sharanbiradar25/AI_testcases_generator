# Testcase Generator — Usage Guide

## Overview

A web app that converts Jira requirements (or any plain-text specs) into structured functional, non-functional, and API test cases using LLMs. Frontend (React/Vite) + Backend (Express/TypeScript).

---

## Prerequisites

- **Node.js** >= 18
- **npm**
- **(Optional) Local LLM runners**: [Ollama](https://ollama.com/) or [LM Studio](https://lmstudio.ai/) if you want to use local models.

---

## Running the Application

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Starts the API server on `http://localhost:3001`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Starts the UI on `http://localhost:5173`.

> Both must run simultaneously. The frontend sends requests to the backend at `localhost:3001`.

---

## Using the App

### Step 1 — Configure a Provider

Go to the **Providers** tab. Six LLM providers are supported:

| Provider       | Type   | Default Endpoint              | Requires API Key |
|----------------|--------|-------------------------------|------------------|
| OpenAI         | Cloud  | `https://api.openai.com/v1`   | Yes              |
| Anthropic Claude | Cloud | (pending SDK integration)     | Yes              |
| Google Gemini  | Cloud  | (pending SDK integration)     | Yes              |
| xAI Grok       | Cloud  | `https://api.x.ai/v1`         | Yes              |
| Ollama         | Local  | `http://localhost:11434`      | No               |
| LM Studio      | Local  | `http://localhost:1234/v1`    | No               |

For each provider, enter:
- **Model name** (e.g. `gpt-4o`, `gemma3:4b`, `local-model`)
- **API Key** (required for cloud providers; optional for local)
- **Base URL** (local providers only — update if your server runs on a different port)

Click **Save Configurations**. Settings are stored in your browser's `localStorage`.

### Step 2 — Generate Test Cases

Go to the **Generator** tab.

1. Select your configured provider from the dropdown.
2. Paste your Jira requirements / acceptance criteria / feature description into the text area.
3. Click **Generate Tests**.

The backend sends your requirements to the chosen LLM with a strict system prompt that returns structured test cases in this format:

- **Test Case ID** (e.g. `TC-FUNC-01`)
- **Title**
- **Type**: Functional / Non-Functional / API
- **Pre-conditions**
- **Test Steps**
- **Expected Result**

Results appear in the output panel and are automatically saved to **History**.

### Step 3 — Review History

Go to the **History** tab to browse past generations. Click any entry to see the full requirements and generated tests. Use **Clear History** to delete all saved entries.

---

## LLM Provider Details

### Cloud Providers

| Provider    | How it works                                                                 |
|-------------|------------------------------------------------------------------------------|
| OpenAI      | Calls `https://api.openai.com/v1/chat/completions`. Works with any OpenAI-compatible model ID. |
| xAI Grok    | Calls `https://api.x.ai/v1/chat/completions`. Requires an API key from the xAI console.       |
| Claude      | Endpoint not yet wired — shows a placeholder message.                        |
| Gemini      | Endpoint not yet wired — shows a placeholder message.                        |

### Local Providers

#### Ollama
1. Install [Ollama](https://ollama.com/) and pull a model: `ollama pull gemma3:4b`
2. Ensure Ollama is running (`ollama serve` or the tray app).
3. In **Providers**, set Base URL to `http://localhost:11434` and model name to the one you pulled.
4. Leave API Key blank.

#### LM Studio
1. Install [LM Studio](https://lmstudio.ai/) and load a model.
2. Start the local inference server ("+ Start Server" button) — defaults to `http://localhost:1234`.
3. In **Providers**, set Base URL to `http://localhost:1234/v1` and model to `local-model` (or your loaded model name).
4. Leave API Key blank.

---

## Environment Variables

| Variable | Default | Description          |
|----------|---------|----------------------|
| `PORT`   | `3001`  | Backend server port  |

Configure via `.env` in the `backend/` directory.

---

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── server.ts          # Express API (/api/generate)
│   │   └── llmProvider.ts     # LLM call logic for all 6 providers
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Root layout with sidebar nav
│   │   ├── components/
│   │   │   ├── Generator.tsx  # Input + generation UI
│   │   │   ├── Settings.tsx   # Provider config forms
│   │   │   └── History.tsx    # Past generation browser
│   │   └── main.tsx           # Entry point
│   ├── package.json
│   └── vite.config.ts
└── USAGE.md
```
