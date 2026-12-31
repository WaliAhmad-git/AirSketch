# AirSketch: Draw in the Air, AI Guesses
Draw in the air with your finger; Gemini guesses, teaches, tells a story, or scores it.

## Deploy
1. Get an API key at https://aistudio.google.com/apikey
2. In this folder: `npx netlify-cli init` (log in, accept the defaults)
3. `npx netlify-cli env:set GEMINI_API_KEYS "key1,key2,key3"` (use your real keys)
4. `npx netlify-cli deploy --prod`

Run locally: `npx netlify-cli dev` (put `GEMINI_API_KEYS=key1,key2,key3` in `.env`).
Optional: set `GEMINI_MODEL` if the default model is unavailable to your key.

## Monitoring
- Availability: `/health` returns the app status and deployed version.
- Live logs: Azure Portal > Web App `airsketch` > Log stream.
- Performance: Web App > Metrics (requests, response time, HTTP 5xx).
- Deployments: Web App > Deployment Center > Logs.
- Health check: Web App > Health check, path `/health`.

## Monitoring
- Availability: `/health` returns the app status and deployed version.
- Live logs: Azure Portal > Web App `airsketch` > Log stream.
- Performance: Web App > Metrics (requests, response time, HTTP 5xx).
- Deployments: Web App > Deployment Center > Logs.
- Health check: Web App > Health check, path `/health`.

## Monitoring
- Availability: `/health` returns the app status and deployed version.
- Live logs: Azure Portal > Web App `airsketch` > Log stream.
- Performance: Web App > Metrics (requests, response time, HTTP 5xx).
- Deployments: Web App > Deployment Center > Logs.
- Health check: Web App > Health check, path `/health`.

## How it works
Webcam → MediaPipe hand tracking → drawing on canvas → PNG → `/api/ai` (serverless, holds the key) → Gemini → answer.

## LinkedIn post (edit after testing)
I built AirSketch for my AI course: you draw in the air with your finger and AI works out what it is.
Problem: drawing apps need touch or a mouse, and early learning can feel passive.
Solution: hand tracking with MediaPipe plus Gemini for understanding the drawing.
Features: air drawing, AI guessing, learning facts, stories, and a scored drawing challenge.
Try it: <your link>
