# AirSketch: AI Air Drawing App (Draw in the Air, AI Guesses)
Draw in the air with your finger; Gemini guesses, teaches, tells a story, or scores it.

## Deploy
A push to `main` is tested, built into a Docker image, pushed to Docker Hub and deployed to Azure App Service by Jenkins or GitHub Actions. See `docs/pipelines.md`.

Run locally: see "Run with Docker" below.

## Monitoring
- Availability: `/health` returns the app status and deployed version.
- Live logs: Azure Portal > Web App `airsketch` > Log stream.
- Performance: Web App > Metrics (requests, response time, HTTP 5xx).
- Deployments: Web App > Deployment Center > Logs.
- Health check: Web App > Health check, path `/health`.

## How it works
Webcam → MediaPipe hand tracking → drawing on canvas → PNG → `/api/ai` (server side, holds the key) → Gemini → answer.

## Run with Docker
    docker build -t airsketch .
    docker run -p 3000:3000 -e GEMINI_API_KEYS=yourkey airsketch
Open http://localhost:3000
