# Helpdesk Ticket Management System

A full-stack support ticket management application designed for efficient issue tracking. Built with Express.js, MongoDB, and a Vanilla JavaScript Single Page Application (SPA) architecture.

---

## Preview

![Kanban Board](docs/kanban.png)
![Ticket Detail](docs/detail.png)
![Ticket List](docs/list.png)
![Create Ticket](docs/create.png)

---

## Architecture

The application follows a 3-layer architecture:

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│   Vanilla JS SPA (Nginx / Port 5500)│
└────────────────┬────────────────────┘
                 │ HTTP REST
┌────────────────▼────────────────────┐
│          Application Layer          │
│   Express.js API (Node / Port 3000) │
│   Routes → Controllers → Models     │
└────────────────┬────────────────────┘
                 │ Mongoose ODM
┌────────────────▼────────────────────┐
│          Persistence Layer          │
│         MongoDB (Port 27017)        │
└─────────────────────────────────────┘
```

---

## Technical Stack

| Layer | Technology |
|:--- |:--- |
| **Frontend** | Vanilla JavaScript (SPA), HTML5, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Atlas or Docker) |
| **ODM** | Mongoose |
| **Containerization** | Docker, Docker Compose |
| **Testing** | Jest, Supertest |

---

## Key Features

- **Ticket Creation:** Submit support requests with title, description, and contact information.
- **Kanban Board View:** Visualize ticket progression through different workflow stages.
- **Status Management:** Filter tickets by status (Pending, Accepted, Resolved, Rejected).
- **Data Sorting:** Organize tickets by last updated or creation date.
- **Ticket Detail Modal:** View full ticket information including description and timestamps.
- **Immutability:** Tickets cannot be deleted once created to ensure data integrity.
- **RESTful API:** Robust backend with structured error handling and validation.

---

## Project Structure

The project is organized into two main directories following a layered architecture.

**Backend** (`/backend`) — REST API server
- `src/config/` — Database connection setup
- `src/models/` — Mongoose schema definitions
- `src/controllers/` — Business logic and request handling
- `src/routes/` — API endpoint definitions
- `src/middleware/` — Error handling middleware
- `tests/` — Unit tests

**Frontend** (`/frontend`) — Vanilla JS SPA
- `js/components/` — Reusable UI components (Sidebar, Modals)
- `js/pages/` — Page renderers (Kanban, Ticket List)
- `js/services/` — API communication layer
- `js/utils/` — Utility/helper functions

---

## Installation and Setup

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed on your system.

### Deployment via Docker (Recommended)

1. **Clone the repository:**
    ```bash
    git clone https://github.com/Chayanada/chayanada-helpdesk-test.git
    cd chayanada-helpdesk-test
    ```

2. **Configure environment variables:**
    ```bash
    cp backend/.env.example backend/.env
    ```

3. **Launch all services:**
    ```bash
    docker-compose up --build
    ```

| Service | URL |
|:--- |:--- |
| Frontend | http://localhost:5500 |
| Backend API | http://localhost:3000 |
| MongoDB | mongodb://localhost:27017 |

---

### Manual Installation (Local Environment)

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configure MONGODB_URI in .env
npm run dev
```

#### Frontend

```bash
# Open frontend/index.html with Live Server extension in VS Code
# or run:
cd frontend
npx serve .
```

---

## API Reference

| Method | Endpoint | Description |
|:--- |:--- |:--- |
| `POST` | `/tickets` | Create a new ticket |
| `GET` | `/tickets` | Get all tickets (supports `?status=` filter) |
| `GET` | `/tickets/:id` | Get ticket by ID |
| `PATCH` | `/tickets/:id` | Update ticket status |

---

## Running Tests

```bash
cd backend
npm test
```
All 6 tests should pass covering POST, GET, and PATCH endpoints.

---

## Environment Variables

Create `backend/.env` based on `backend/.env.example`:

```env
# Use Docker MongoDB (recommended)
MONGODB_URI=mongodb://mongo:27017/helpdesk

# Or use MongoDB Atlas
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/helpdesk

PORT=3000
```

---