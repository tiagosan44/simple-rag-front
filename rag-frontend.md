# frontend.md

## Project Overview

This markdown file contains detailed, implementable instructions for the **frontend** portion of a small RAG (Retrieval-Augmented Generation) demo app intended for a developer portfolio. The frontend is a React + Vite application that exposes a clean chat-like UI for asking questions, viewing retrieved context chunks, and examining generation metadata. The instructions are detailed so an AI agent inside an IDE (e.g., Cursor, JetBrains AI, Claude) can read and implement them directly.

---

## Business Goals

- Provide a polished, fast demo that shows a full RAG workflow: user question → retrieved context → LLM generated answer.
- Be visually clean and instantly usable for interviews/portfolio walkthroughs.
- Lightweight and cheap to run (local Docker + small cloud instance optional).
- Include debug views that show: retrieved chunks, similarity scores, and the exact prompt sent to the LLM.

---

## Tech Stack

- Framework: React 18 + Vite
- Language: TypeScript (recommended) — if prefer JS, follow same structure but remove types
- Styling: Tailwind CSS (for quick, modern look) or plain CSS modules
- HTTP client: fetch API (native) or axios
- State management: React hooks + context (no Redux needed)
- Optional: Headless UI components for dialog/modal

---

## Folder Structure (exact)

```
frontend/
├─ public/
│  └─ index.html
├─ src/
│  ├─ assets/
│  ├─ components/
│  │   ├─ ChatWindow.tsx
│  │   ├─ MessageBubble.tsx
│  │   ├─ Sidebar.tsx
│  │   └─ RetrievedChunkCard.tsx
│  ├─ hooks/
│  │   └─ useChat.ts
│  ├─ services/
│  │   └─ api.ts
│  ├─ styles/
│  │   └─ index.css
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ types.ts
├─ vite.config.ts
├─ package.json
└─ README.md
```

---

## Installation & Dev Commands

Provide these exact commands in the README so an AI can implement the scripts in package.json and CI.

```bash
# create project (if starting from scratch)
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install

# install extras
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# dev server
npm run dev

# build
npm run build

# preview production build
npm run preview
```

**package.json**: ensure scripts include:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint . --ext .ts,.tsx",
  "format": "prettier --write ."
}
```

---

## UI/UX Requirements (exact)

1. **Top bar**: Project title, small description, small control panel with environment selector ("Local" / "Staging"), and a toggle for "Debug Mode".
2. **Main column (Chat)**: Chat input at bottom, list of message bubbles above. Each message bubble shows who spoke (User / Assistant). Assistant bubbles include a small "details" chevron to expand metadata.
3. **Right sidebar**: Shows latest retrievals for the currently selected assistant message: list of `RetrievedChunkCard` components with: chunk text (truncated), source id, and similarity score (0.0–1.0). Clicking a chunk opens a modal showing the full chunk.
4. **Debug mode**: When toggled ON, the assistant message expands to show: (a) top-k retrieved text inserted into the prompt, (b) final prompt given to the LLM, (c) raw LLM response, (d) request/response timing metrics.
5. **Accessibility**: Basic keyboard support (Enter to send, Esc to close modals). Screen-reader friendly roles for main sections.

---

## API Contract (frontend → backend)

The frontend will talk to a backend server with the following endpoints. All endpoints use JSON over HTTP and return `200` + JSON on success, `4xx`/`5xx` on errors.

1. `POST /api/ask`
    - Body:
      ```json
      {
        "question": "string",
        "top_k": 4,
        "temperature": 0.0
      }
      ```
    - Response:
      ```json
      {
        "answer": "string",
        "source_chunks": [
          {"id":"string","text":"string","score":0.87}
        ],
        "raw_llm": "string",
        "prompt": "string",
        "latency_ms": 230
      }
      ```

2. `POST /api/embed`
    - Body: `{ "text": "string" }`
    - Response: `{ "embedding_id": "string", "vector_dim": 1536 }` (useful for admin tooling)

3. `POST /api/search`
    - Body: `{ "query": "string", "top_k": 5 }`
    - Response: `{ "results": [{ "id":"string","text":"string","score":0.92 }] }`

Notes: keep endpoints simple & synchronous for first version.

---

## Frontend Implementation Details (components)

**services/api.ts** — provides typed helpers to call the backend. Example functions:

```ts
export async function ask(question: string, top_k = 4) {
  const res = await fetch('/api/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, top_k })
  });
  if (!res.ok) throw new Error('Server error');
  return res.json();
}
```

**hooks/useChat.ts** — manages chat state, sending requests, handling loading and errors, persisting chat in localStorage.

**components/ChatWindow.tsx** — renders messages and input. On submit call `ask()` and append messages. When message received, render assistant bubble and update sidebar retrievals.

**components/RetrievedChunkCard.tsx** — shows preview + score; clicking opens modal.

**types.ts** — types for `Message`, `AssistantResponse`, `SourceChunk`.

---

## Styling & UX Notes

- Use Tailwind utilities for responsive layout. Main layout: `grid grid-cols-3` with center `col-span-2` chat and right `col-span-1` sidebar. Mobile: single-column.
- Message bubble colors: user = gray/neutral, assistant = blue/indigo. Keep color palette minimal.
- Small animations for appearing messages (fade + slide) to make demo look polished.

---

## Testing & Acceptance Criteria

- Unit tests: simple tests for `api.ts` functions using msw (mock service worker) or jest fetch mocks.
- Integration: storybook snapshots for `RetrievedChunkCard` and `MessageBubble`.
- Acceptance: manual scenario where asking a question returns a clear answer + at least one retrieved chunk and debug view shows prompt.

---

## Deployment

- Build with `npm run build` and host on Vercel/Netlify or serve static with an Nginx container. For the portfolio, simplest is to use Vercel.
- Ensure the backend URL (`/api`) is proxied to your backend server (use rewrites in Vercel or a small adapter). For local demos, use `proxy` field in `vite.config.ts`.

---

## Example README snippet (copy-paste)

```
# RAG-frontend

Run locally:

1. npm install
2. npm run dev

Open http://localhost:5173

Configure the backend URL with environment variable VITE_API_BASE_URL
```

---

## Deliverables for frontend.md

- Fully working TypeScript React/Vite app with the components listed above
- README with all commands and environment variables
- Minimal unit tests and a short demo script to exercise the `/api/ask` flow
- Styling ready for light/dark mode (optional)


---