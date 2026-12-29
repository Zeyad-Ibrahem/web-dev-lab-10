# Web Dev Lab 10 - Docker, Railway, and CI

**Student:** Zeyad Magdy Mostafa | **ID:** 18P4163

This repository deploys the Lab 9 Course Management API with Docker. The API uses Express, Mongoose, and MongoDB. It reads its port and database connection from `PORT` and `MONGO_URI` and listens on `0.0.0.0` for container hosting.

## Local setup

```powershell
npm ci
npm test
Copy-Item .env.example .env
npm start
```

Set `MONGO_URI` in `.env` to a reachable MongoDB server before starting the API. The local standalone default uses port 5000.

## Docker

Run the image against a MongoDB server reachable from the container:

```powershell
docker build -t web-dev-lab-10 .
docker run --env-file .env -p 5000:5000 web-dev-lab-10
```

For a MongoDB instance on the Windows host, use `mongodb://host.docker.internal:27017/cse343_lab10` as `MONGO_URI`. A container's `localhost` refers to the container itself.

To run the backend and a persistent MongoDB container together:

```powershell
docker compose up --build
```

Compose gives the backend `mongodb://mongo:27017/cse343_lab10` and stores database files in the `mongo_data` volume. The API is available at `http://localhost:5000/api/health` and `http://localhost:5000/api/courses`.

## Railway

Connect this GitHub repository as a backend service. Railway detects the root Dockerfile. Add a Railway MongoDB service, then set the backend variable `MONGO_URI` to `${{MongoDB.MONGO_URL}}`, using the actual MongoDB service name. Railway supplies `PORT`. Generate a public domain for the backend, then enable **Wait for CI** in the backend service settings so a failing GitHub Actions run blocks its deployment.

The GitHub Actions workflow runs `npm ci`, `npm test`, `docker build`, and a Docker Compose API/MongoDB smoke test on each push and pull request to `main`. The health test checks `GET /api/health` returns HTTP 200 and `{ "status": "ok" }`.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/courses` | List courses; optional `?category=` filter |
| POST | `/api/courses` | Create a course |
| GET | `/api/courses/:id` | Get one course |
| PUT / PATCH | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/courses -ContentType 'application/json' -Body '{"title":"Web Development","description":"Build websites","instructorName":"Zeyad Magdy Mostafa","price":100,"category":"Technology"}'
```

Credentials stay in the untracked `.env` file locally or in Railway Variables. No database password is stored in this repository.
