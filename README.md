# IntelliDoc AI

A modern local-first web app for reading, annotating and interacting with documents using AI.  
This repository contains two parts:

- `client/` — A Vite + React + TypeScript frontend (UI for PDF viewing, chat, notes, studio).
- `server/` — A Node/Express TypeScript backend handling uploads and connecting to Google Gemini (Generative AI).

This README explains what the project does, how to run it locally, configuration details (including Gemini API key), troubleshooting, and recommended next steps.

**Project Summary**

- Purpose: Provide a UI to upload and view documents (PDFs), chat with an AI assistant about the document content, take notes, and run studio utilities.
- Frontend: Vite, React 19, TypeScript, TailwindCSS, Framer Motion, Lucide icons, Zustand.
- Backend: Express (TypeScript), uploads with `multer`, optional integration with Google Gemini via `@google/generative-ai`.

**Quick Highlights**

- Local dev experience with HMR via Vite.
- Mockable AI path for development without API keys.
- Simple upload endpoint storing files in `server/uploads`.
- CORS configured and a dev-friendly setup.

**Prerequisites**

- Node.js 18+ (recommended). Verify with: `node -v`
- npm 8+ (or Yarn)
- Git (for source control)
- Windows PowerShell (instructions below use PowerShell)

**Environment / Secrets**

- The server expects environment variables in `server/.env`:
  - `PORT` — port number for server (default `3001`)
  - `GEMINI_API_KEY` — your Google Gemini API key (if you want real AI responses)
  - `CORS_ORIGIN` — origin allowed (e.g., `http://localhost:5173`)
- Example file: `server/.env.example` — replace the real key with a placeholder and never commit secrets.
- Ensure `server/.env` is listed in `.gitignore`.

**Install & Run (development)**
Run server and client in separate terminals.

1. Start the server

- Install deps and start dev server (ts-node)

```powershell
cd "d:\VibeCoding\IntelliDoc AI - AI-Powered\server"
npm install
# copy example to .env and edit it
copy [.env.example](http://_vscodecontentref_/0) .env
notepad .env   # set GEMINI_API_KEY (or leave empty for mock mode)
npm run dev
```
