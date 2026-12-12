# NOVA AI — Gemini-powered starter

This is a local starter project for the NOVA AI website. It uses Google's official
`@google/genai` JavaScript SDK from a Node.js backend. The Gemini API key stays on
the server in `.env`; it is never sent to the browser.

## 1. Get your API key
Create a key in Google AI Studio: https://aistudio.google.com/apikey

Do not paste the key into `public/index.html`, `server.js`, GitHub, or a public chat.

## 2. Install Node.js
Install a current Node.js LTS release from https://nodejs.org/

## 3. Configure the project
Open this folder in a terminal and run:

```bash
npm install
```

Copy `.env.example` to a new file named `.env`, then replace the placeholder:

```env
GEMINI_API_KEY=your_real_key_here
PORT=3000
```

Keep `.env` private. It is excluded by `.gitignore`.

## 4. Start NOVA AI

```bash
npm start
```

Open http://localhost:3000 in your browser.

## 5. What is connected
- Website chat UI
- Node/Express backend
- Google Gemini via `@google/genai`
- Conversation context for the latest 20 messages
- API key kept server-side

The starter uses `gemini-2.5-flash`. Model availability, quotas and pricing depend
on your Google AI Studio project and can change. If this model is unavailable in
your account, select an available text model in `server.js`.

## 6. Before public launch
Add rate limiting, abuse protection, user authentication if needed, privacy policy,
terms, usage limits, monitoring and deployment secrets. Do not deploy with a
hard-coded API key. Set `GEMINI_API_KEY` as a server-side environment variable
in your hosting provider.

Official references:
- https://ai.google.dev/gemini-api/docs/get-started
- https://googleapis.github.io/js-genai/
