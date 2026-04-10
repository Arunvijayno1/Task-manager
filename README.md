# Task Manager

A full stack Task Manager app built with React (frontend) and Node.js/Express (backend).

## Features

- View all tasks
- Add new tasks
- Mark tasks as complete/incomplete
- Edit task titles (double-click or pencil icon)
- Delete tasks
- Filter by All / Active / Completed
- Loading and error states throughout
- In-memory storage (no database required)

## Project Structure

```
task-manager/
├── docker-compose.yml
├── backend/               # Express REST API
│   ├── src/
│   │   ├── index.js
│   │   ├── routes/tasks.js
│   │   ├── middleware/errorHandler.js
│   │   └── data/taskStore.js
│   └── package.json
└── frontend/              # React app
    ├── src/
    │   ├── App.jsx / App.css
    │   ├── api/tasks.js
    │   ├── hooks/useTasks.js
    │   └── components/
    │       ├── TaskForm.jsx
    │       ├── TaskList.jsx
    │       └── TaskItem.jsx
    └── package.json
```

## Setup & Run

### Option 1 — Local (recommended for development)

**Backend**
```bash
cd backend
npm install
npm start
# Runs on http://localhost:4000
```

**Frontend** (new terminal)
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

The frontend proxies `/tasks` requests to `http://localhost:4000` via the `proxy` field in `package.json`.

### Option 2 — Docker

```bash
docker-compose up --build
# Frontend: http://localhost:3000
# Backend:  http://localhost:4000
```

## API Endpoints

| Method | Endpoint      | Description          |
|--------|---------------|----------------------|
| GET    | /tasks        | Return all tasks     |
| POST   | /tasks        | Create a new task    |
| PATCH  | /tasks/:id    | Update title/status  |
| DELETE | /tasks/:id    | Delete a task        |

### Example requests

```bash
# Get all tasks
curl http://localhost:4000/tasks

# Create a task
curl -X POST http://localhost:4000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'

# Mark complete
curl -X PATCH http://localhost:4000/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete
curl -X DELETE http://localhost:4000/tasks/<id>
```

## Assumptions & Trade-offs

- **In-memory storage**: Tasks reset on server restart. This matches the assignment spec ("in-memory storage is acceptable") and keeps setup simple. To persist data, the `taskStore.js` module can be swapped for a file-based or database-backed store with no changes to routes.
- **No auth**: Out of scope for this exercise.
- **Proxy setup**: The React dev server proxies API calls to avoid CORS issues during development. In production (Docker), `REACT_APP_API_URL` should point to the backend.
- **Bonus items completed**: task filtering (all/active/completed) and edit task title are both included. Docker setup provided.
