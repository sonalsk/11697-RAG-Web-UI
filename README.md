# QnA Portal

A chatbot-style React (Vite) UI

## Setup

```bash
npm install
cp .env.example .env
npm run dev # http://localhost:5173
```

## Local testing without the real backend

```bash
npm run mock # mock service on http://localhost:8000

VITE_API_URL=http://localhost:8000 npm run dev
```
