# Fit Tracker Corp

React/Vite frontend, NestJS API, and PostgreSQL.

## Prerequisites

- Git and Docker with Docker Compose v2.
- On Windows, install [Docker Desktop with WSL 2](https://docs.docker.com/desktop/setup/install/windows-install/). In PowerShell, run `winget install --id Docker.DockerDesktop --exact`. If WSL is missing, run `wsl --install --no-distribution` in an administrator PowerShell and restart if prompted. For an outdated WSL, run `wsl --update`. Start Docker Desktop and wait for `docker info` to succeed.
- For a terminal-only setup in Ubuntu 24.04 on WSL 2, run `sudo apt update`, `sudo apt install -y docker.io docker-compose-v2`, and `sudo systemctl enable --now docker`. Run the Bash commands below from the repository root in Ubuntu, using `sudo` for Docker commands if needed.
- Node.js and Make are optional for the Compose workflow.

## Run locally

For a fresh checkout:

```sh
git clone https://github.com/filippovskii09/fit-tracker-corp.git
cd fit-tracker-corp
```

From the repository root, create the backend env file if it is missing.

**PowerShell**

```powershell
if (!(Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
```

**Bash**

```bash
test -f backend/.env || cp backend/.env.example backend/.env
```

Run from either shell:

```sh
docker compose up -d --build --wait
docker compose exec -T backend npm run migration:run
docker compose exec -T backend npm run seed
docker compose ps
```

- Frontend at <http://localhost:3001>.
- Verify the API and database at <http://localhost:3000/api/v1/exercises>. Expect HTTP 200 with a JSON array.
- If startup fails, run `docker compose logs --tail=100`.
- Run `docker compose down` to stop the stack and keep the PostgreSQL volume.

## Repository guide

- `frontend/` contains the React app. `backend/` contains the API and migrations.
- AI agents start with [AGENTS.md](AGENTS.md).
