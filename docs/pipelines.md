# CI/CD Pipelines

Both pipelines test the app, push `airsketch` to Docker Hub and deploy it to the same Azure Web App.

| | Jenkins | GitHub Actions |
|---|---|---|
| File | `Jenkinsfile` | `.github/workflows/ci-cd.yml` |
| Runs on | Local Jenkins in Docker | GitHub-hosted Ubuntu runner |
| Trigger | Poll SCM, about every 2 minutes | Push and Pull Request to `main` |
| Tests | Docker `test` stage | `npm test` |
| Secrets | Jenkins credentials | GitHub secrets |
| Azure deploy | Deployment webhook | OIDC login, then webapps-deploy |
| Verify | `/health` shows the commit SHA | `/health` shows the commit SHA |

Pull Requests only run tests in GitHub Actions. Publish and deploy run on push.
