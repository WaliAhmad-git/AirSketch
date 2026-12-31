```mermaid
flowchart LR
  Dev[Developer] --> GH[GitHub] --> CI[Jenkins or GitHub Actions]
  CI --> Hub[Docker Hub] --> App[Azure Web App]
  User --> App --> Gemini[Gemini API]
```
