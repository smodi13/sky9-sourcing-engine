# Sky9 Technical Startup Sourcing Engine

This is the deployable website for the Sky9 Capital Associate Investor work sample. It includes the research PDF, completed Excel model, starter Excel model, interactive company filter, score dashboard, and a server-side analyst route.

## Local setup

```bash
npm install
npm run dev
```

The Vite dev server runs the frontend. The analyst route requires Vercel's local runtime.

```bash
npm install -g vercel
vercel dev
```

## Vercel environment variables

Add these in Vercel Project Settings, then redeploy.

```bash
NVIDIA_API_KEY=your_key_here
NVIDIA_MODEL=meta/llama-3.1-70b-instruct
```

The browser never sees the key. The frontend posts to `/api/analyze`, and the API key is read only inside `api/analyze.js` on the server.

## What to send to Sky9

Lead with the PDF memo and completed Excel workbook. Use this website as a polished appendix. The site also includes download buttons for the PDF, completed model, and starter model under `public/downloads`.

## Project structure

```text
api/analyze.js                Vercel serverless route
public/data/startups.json     Company universe and scores
public/downloads/             PDF and Excel files
src/main.jsx                  App logic
src/styles.css                Finance-style visual design
```
