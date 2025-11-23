# RAG Frontend

Frontend application for a Retrieval-Augmented Generation (RAG) demo built with React, TypeScript, and Vite.

## Overview

This is a React + Vite application that provides a clean chat-like UI for interacting with a RAG backend. It allows users to:

- Ask questions and receive AI-generated answers
- View retrieved context chunks with similarity scores
- Examine debug information including prompts, raw LLM responses, and metadata
- Toggle between local and staging environments
- Adjust retrieval parameters (top-k)

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Fetch API (native)

## Prerequisites

- Node.js 18+ and npm
- Backend server running (see [rag-backend](../rag-backend/README.md))

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (optional):
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:8080
```

If `VITE_API_BASE_URL` is not set, the app will use relative URLs (works with Vite proxy in development).

## Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

The Vite dev server is configured to proxy `/api` requests to `http://localhost:8080` (the backend server).

## Build

Build for production:

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Features

### UI Components

- **Top Bar**: Project title, environment selector, debug mode toggle, top-k selector, and clear chat button
- **Chat Window**: Main conversation area with message bubbles for user and assistant messages
- **Sidebar**: Displays retrieved chunks for the selected assistant message
- **Debug Mode**: When enabled, shows detailed metadata including:
  - Retrieved context chunks
  - Full prompt sent to LLM
  - Raw LLM response
  - Latency metrics
  - Token usage (if available)

### Functionality

- **Persistent Chat History**: Messages are saved to localStorage
- **Message Selection**: Click on assistant messages to view their retrieved chunks in the sidebar
- **Chunk Details**: Click on chunk cards to view full text in a modal
- **Keyboard Support**: 
  - Enter to send message
  - Shift+Enter for new line
  - Esc to close modals

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ChatWindow.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── Sidebar.tsx
│   │   └── RetrievedChunkCard.tsx
│   ├── hooks/
│   │   └── useChat.ts
│   ├── services/
│   │   └── api.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── vite.config.ts
├── package.json
└── README.md
```

## API Integration

The frontend communicates with the backend through three main endpoints:

1. **POST /api/ask** - Submit a question and get an AI-generated answer with retrieved chunks
2. **POST /api/embed** - Get embeddings for text (admin/debugging)
3. **POST /api/search** - Perform similarity search (admin/debugging)

See the [backend README](../rag-backend/README.md) for detailed API documentation.

## Configuration

### Environment Variables

- `VITE_API_BASE_URL` - Base URL for the backend API (default: empty, uses proxy in dev)

### Vite Proxy

In development, the Vite server proxies `/api` requests to `http://localhost:8080`. This is configured in `vite.config.ts`.

## Deployment

### Vercel/Netlify

1. Build the project: `npm run build`
2. Deploy the `dist/` directory
3. Configure environment variables in your hosting platform
4. Set up API rewrites to proxy `/api` requests to your backend server

### Docker/Nginx

1. Build: `npm run build`
2. Serve the `dist/` directory with Nginx
3. Configure Nginx to proxy `/api` requests to your backend

## Troubleshooting

### CORS Errors

Ensure the backend CORS configuration includes your frontend origin. The default backend config allows `http://localhost:5173`.

### API Connection Issues

- Verify the backend is running on port 8080
- Check `VITE_API_BASE_URL` if using production builds
- In development, the Vite proxy should handle routing automatically

### Build Errors

- Ensure Node.js 18+ is installed
- Clear `node_modules` and reinstall: `rm -rf node_modules package-lock.json && npm install`

## License

This project is provided as-is for demo and educational purposes.

