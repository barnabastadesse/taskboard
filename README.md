# Task Board

A small full-stack task management application: a Spring Boot REST API backed by H2, with a React (Vite) frontend that consumes it.

Built as a portfolio project for a graduate software engineering role, demonstrating full-stack development, REST API design, automated testing on both sides, and a clean Git workflow.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.3.5, Spring Web, Spring Data JPA, H2, Bean Validation |
| Frontend | React 19, Vite 8, plain `fetch` |
| Backend tests | JUnit 5, Mockito, Spring Boot Test |
| Frontend tests | Vitest, React Testing Library, jsdom |

## Architecture

The backend follows a Controller → Service → Repository layering so each concern is testable in isolation. The frontend is deliberately a single `App.jsx` component for a project this size — the state is small enough that splitting it further would be ceremony without benefit.

## API

Base URL: `http://localhost:8080/api/tasks`

| Method | Path | Description |
|---|---|---|
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks/{id}` | Get one task |
| POST | `/api/tasks` | Create a task (`{ title, description }`) |
| PUT | `/api/tasks/{id}` | Update a task (title, description, status) |
| DELETE | `/api/tasks/{id}` | Delete a task |

Task status values: `TODO`, `IN_PROGRESS`, `DONE`.

Missing resources return a clean JSON 404 via a global `@RestControllerAdvice` rather than a default Spring whitelabel error page.

## Running Locally

### 1. Backend

Open the `backend` folder in IntelliJ IDEA and run `BackendApplication` (right-click the file and select **Run**, or use the green play button).

- Alternatively, from the **Maven** tool window on the right: **Plugins → spring-boot → `spring-boot:run`**.
- The API starts on `http://localhost:8080`. It uses an in-memory H2 database, so data resets on restart.

### 2. Frontend

Open a second terminal at the project root and run:

```powershell
cd frontend
npm install
npm run dev