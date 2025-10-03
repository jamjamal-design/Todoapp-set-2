# Todoapp set 2 — Deployment notes

This project is a static frontend with a serverless function used to categorize todo items.

Key points
- Static files (HTML/CSS/JS) are served from the repository root.
- Serverless functions live under the `api/` directory. Example: `api/categorise.js` is available at `/api/categorise`.
- `vercel.json` contains rewrites and header rules for routing and caching.

Environment variables
- `OPENAI_API_KEY` — required by the `api/categorise.js` function. Set this in the Vercel dashboard under Project Settings → Environment Variables.
- `ALLOW_ORIGIN` — optional. If set, the API will only respond to requests from that origin. Use the full origin value (including scheme), e.g. `https://yourdomain.com`.

Deploying
1. Push your repo to GitHub (or any Git provider connected to Vercel).
2. Import the project into Vercel (https://vercel.com/new).
3. Set `OPENAI_API_KEY` and, optionally, `ALLOW_ORIGIN` in Vercel's Environment Variables.
4. Deploy. Your site root will serve HTML pages and `/api/categorise` will run the serverless function.

Local checks
- Validate `vercel.json` parses with Node:

```powershell
node -e "JSON.parse(require('fs').readFileSync('c:/Users/HP/OneDrive/Desktop/Level five/Assignment/Todoapp set 2/vercel.json','utf8')); console.log('OK')"
```

Recommended next steps
- Add error-handling and CORS headers in the API if the frontend calls it from different origins.
- Add tests for the API behavior (mock OpenAI responses) if desired.

## Example: Fetching a category from the API

```javascript
async function getCategory(todoText) {
  const resp = await fetch('/api/categorise', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todoText })
  });
  if (!resp.ok) throw new Error('Network error');
  const data = await resp.json();
  return data.category; // e.g. 'Work', 'Personal', 'General'
}
```

## Local environment and secrets

For local development you can store secrets in a `.env` file (do not commit it).

1. Copy the example file in the project root:

```powershell
copy .env.example .env
```

2. Edit `.env` and replace the placeholder with your real OpenAI key and optional ALLOW_ORIGIN:

```
OPENAI_API_KEY=your-real-key-here
ALLOW_ORIGIN=http://localhost:3000
```

3. When running serverless functions locally (for example with the Vercel CLI), the environment variables will be picked up.

On Vercel: set `OPENAI_API_KEY` and optionally `ALLOW_ORIGIN` under Project → Settings → Environment Variables (add them for Production/Preview/Development as needed).

## Git pre-commit hook (secrets protection)

This repo includes a versioned pre-commit hook in `.githooks/pre-commit` that blocks commits containing `.env` or common token patterns (e.g. `sk-`, `AIza`).

To enable it locally run:

```powershell
git config core.hooksPath .githooks
```

If you want to enable it for all contributors automatically, you can add a short setup script or document the command in your contributing guide.

If you must bypass the hook for a particular commit use `--no-verify` (not recommended):

```powershell
git commit -m "..." --no-verify
```

Important: if you ever committed a real secret, rotate it immediately (treat committed secrets as compromised).
# Todoapp set 2 — Deployment notes

This project is a static frontend with a serverless function used to categorize todo items.

Key points
- Static files (HTML/CSS/JS) are served from the repository root.
- Serverless functions live under the `api/` directory. Example: `api/categorise.js` is available at `/api/categorise`.
- `vercel.json` contains rewrites and header rules for routing and caching.

Environment variables
- `OPENAI_API_KEY` — required by the `api/categorise.js` function. Set this in the Vercel dashboard under Project Settings → Environment Variables.
- `ALLOW_ORIGIN` — optional. If set, the API will only respond to requests from that origin. Use the full origin value (including scheme), e.g. `https://yourdomain.com`.

Deploying
1. Push your repo to GitHub (or any Git provider connected to Vercel).
2. Import the project into Vercel (https://vercel.com/new).
3. Set `OPENAI_API_KEY` and, optionally, `ALLOW_ORIGIN` in Vercel's Environment Variables.
4. Deploy. Your site root will serve HTML pages and `/api/categorise` will run the serverless function.

Local checks
- Validate `vercel.json` parses with Node:

```powershell
node -e "JSON.parse(require('fs').readFileSync('c:/Users/HP/OneDrive/Desktop/Level five/Assignment/Todoapp set 2/vercel.json','utf8')); console.log('OK')"
```

Recommended next steps
- Add error-handling and CORS headers in the API if the frontend calls it from different origins.
- Add tests for the API behavior (mock OpenAI responses) if desired.

## Example: Fetching a category from the API

```javascript
async function getCategory(todoText) {
  const resp = await fetch('/api/categorise', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todoText })
  });
  if (!resp.ok) throw new Error('Network error');
  const data = await resp.json();
  return data.category; // e.g. 'Work', 'Personal', 'General'
}
```

## Local environment and secrets

For local development you can store secrets in a `.env` file (do not commit it).

1. Copy the example file in the project root:

```powershell
copy .env.example .env
```

2. Edit `.env` and replace the placeholder with your real OpenAI key and optional ALLOW_ORIGIN:

```
OPENAI_API_KEY=your-real-key-here
ALLOW_ORIGIN=http://localhost:3000
```

3. When running serverless functions locally (for example with the Vercel CLI), the environment variables will be picked up.

On Vercel: set `OPENAI_API_KEY` and optionally `ALLOW_ORIGIN` under Project → Settings → Environment Variables (add them for Production/Preview/Development as needed).
# Todoapp set 2 — Deployment notes

This project is a static frontend with a serverless function used to categorize todo items.

Key points
- Static files (HTML/CSS/JS) are served from the repository root.
- Serverless functions live under the `api/` directory. Example: `api/categorise.js` is available at `/api/categorise`.
- `vercel.json` contains rewrites and header rules for routing and caching.

Environment variables
- `OPENAI_API_KEY` — required by the `api/categorise.js` function. Set this in the Vercel dashboard under Project Settings → Environment Variables.

Deploying
1. Push your repo to GitHub (or any Git provider connected to Vercel).
2. Import the project into Vercel (https://vercel.com/new).
3. Set `OPENAI_API_KEY` in Vercel's Environment Variables.
4. Deploy. Your site root will serve HTML pages and `/api/categorise` will run the serverless function.

Local checks
- Validate `vercel.json` parses with Node:

```powershell
node -e "JSON.parse(require('fs').readFileSync('c:/Users/HP/OneDrive/Desktop/Level five/Assignment/Todoapp set 2/vercel.json','utf8')); console.log('OK')"
```

Recommended next steps
- Add error-handling and CORS headers in the API if the frontend calls it from different origins.
- Add tests for the API behavior (mock OpenAI responses) if desired.

## Example: Fetching a category from the API

```javascript
async function getCategory(todoText) {
  const resp = await fetch('/api/categorise', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todoText })
  });
  if (!resp.ok) throw new Error('Network error');
  const data = await resp.json();
  return data.category; // e.g. 'Work', 'Personal', 'General'
}
```

## Local environment and secrets

For local development you can store secrets in a `.env` file (do not commit it).

1. Copy the example file in the project root:

```powershell
copy .env.example .env
```

2. Edit `.env` and replace the placeholder with your real OpenAI key:

```
OPENAI_API_KEY=your-real-key-here
```

3. When running serverless functions locally (for example with the Vercel CLI), the environment variable will be picked up.

On Vercel: set `OPENAI_API_KEY` under Project → Settings → Environment Variables (add it for Production/Preview/Development as needed).
# Todoapp set 2 — Deployment notes

This project is a static frontend with a serverless function used to categorize todo items.

Key points
- Static files (HTML/CSS/JS) are served from the repository root.
- Serverless functions live under the `api/` directory. Example: `api/categorise.js` is available at `/api/categorise`.
- `vercel.json` contains rewrites and header rules for routing and caching.

Environment variables
- `OPENAI_API_KEY` — required by the `api/categorise.js` function. Set this in the Vercel dashboard under Project Settings → Environment Variables.

Deploying
1. Push your repo to GitHub (or any Git provider connected to Vercel).
2. Import the project into Vercel (https://vercel.com/new).
3. Set `OPENAI_API_KEY` in Vercel's Environment Variables.
4. Deploy. Your site root will serve HTML pages and `/api/categorise` will run the serverless function.

Local checks
- Validate `vercel.json` parses with Node:
```powershell
node -e "JSON.parse(require('fs').readFileSync('c:/Users/HP/OneDrive/Desktop/Level five/Assignment/Todoapp set 2/vercel.json','utf8')); console.log('OK')"
```

Recommended next steps
- Add error-handling and CORS headers in the API if the frontend calls it from different origins.
- Add tests for the API behavior (mock OpenAI responses) if desired.


## Example: Fetching a category from the API

```javascript
async function getCategory(todoText) {
  const resp = await fetch('/api/categorise', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todoText })
  });
  if (!resp.ok) throw new Error('Network error');
  const data = await resp.json();
  return data.category; // e.g. 'Work', 'Personal', 'General'
}
```
