# Campus Facility Complaint Management System (FSD3 - MT2)

Full Stack Development practical examination project. A web application that allows students to submit complaints related to campus facilities and allows complaints to be viewed and managed through a React frontend and Express/MongoDB backend.

- **Student Name:** AKSHAY SHEORAN
- **Roll Number:** CSE 12
- **Registration Number:** 2500320100145
- **Repository:** https://github.com/akshaysheoranofficial/fsd3-mt2

## Live Deployment (Render)

| Service | URL |
| --- | --- |
| Frontend (Static Site) | https://fsd3-mt2-frontend.onrender.com |
| Backend (Web Service) | https://fsd3-mt2-backend.onrender.com |
| Backend Health Check | https://fsd3-mt2-backend.onrender.com/api/health |
| Dashboard API | https://fsd3-mt2-backend.onrender.com/api/dashboard |

> Render free instances may take 30-50 seconds to wake up after a period of inactivity.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js (Vite), React Router, Fetch API, React Hooks |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Deployment | Render (backend Web Service + frontend Static Site) |

## Features

### Module 1: Complaint Management
- Submit a complaint with `studentName`, `rollNumber`, `email`, `category`, `location`, `description`.
- Every new complaint gets the initial status `Pending`.
- View all complaints in a table.
- View complete complaint details.
- Search complaints by roll number.
- Filter complaints by category and status.
- Filter state is synced with the URL query string (`/complaints?status=Pending`).
- Sort complaints by newest first or oldest first.

### Module 2: Complaint Status Management
- Update complaint status to `Pending`, `In Progress`, or `Resolved`.
- Update complaint details.
- Delete a complaint.

### Dashboard
- Total complaints.
- Pending complaints.
- In-progress complaints.
- Resolved complaints.
- Each stat card links to the matching filtered complaint list.

### Additional UX and Tooling
- Responsive layout that works on desktop and mobile.
- Custom 404 page for unknown routes.
- Request logging and graceful shutdown in the backend.
- Idempotent seed script for loading sample complaints.
- Render Blueprint (`render.yaml`) and root helper npm scripts.
- Detailed validation messages and proper HTTP status codes for all APIs.

## Screenshots

| Dashboard | Submit Complaint |
| --- | --- |
| ![Dashboard](screenshots/dashboard.png) | ![Submit Complaint](screenshots/submit-complaint.png) |

| All Complaints | Complaint Details |
| --- | --- |
| ![All Complaints](screenshots/all-complaints.png) | ![Complaint Details](screenshots/complaint-details.png) |

<img src="screenshots/not-found.png" alt="404 Page Not Found" width="600" />

The footer on every page displays the student name and roll number:

```
AKSHAY SHEORAN
Roll No: CSE 12 | 2500320100145
```

## Project Structure

```
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   ├── ComplaintDetails.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── screenshots/             # UI screenshots (dashboard, submit, list, details, 404)
├── package.json             # Root helper scripts
├── render.yaml              # Render Blueprint deployment config
└── README.md
```

## Database

- **Database name:** `CampusComplaintDB`
- **Collection name:** `complaints`
- **Timestamps:** `createdAt` and `updatedAt` are maintained automatically (`timestamps: true`).

### Complaint Schema Fields

| Field | Type | Validation |
| --- | --- | --- |
| `studentName` | String | Required, 2-100 characters |
| `rollNumber` | String | Required, uppercase, 2-30 characters |
| `email` | String | Required, valid email, lowercase |
| `category` | String | Required, one of: Classroom, Laboratory, Library, Washroom, Electricity, Internet, Other |
| `location` | String | Required, 2-150 characters |
| `description` | String | Required, 10-1000 characters |
| `status` | String | One of: Pending, In Progress, Resolved. Default: Pending |
| `createdAt` | Date | Auto-generated |
| `updatedAt` | Date | Auto-generated |

## REST API

Base URL: `/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/complaints` | Submit a new complaint |
| GET | `/api/complaints` | Get all complaints (supports `rollNumber`, `category`, `status` filters and `sort`) |
| GET | `/api/complaints/:id` | Get complaint details |
| PUT | `/api/complaints/:id` | Update complaint details/status |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Get complaint statistics (`total`, `pending`, `inProgress`, `resolved`) |
| GET | `/api/health` | Health check |

### Query Parameters for `GET /api/complaints`

- `rollNumber` - case-insensitive search by roll number
- `category` - exact category filter
- `status` - exact status filter (`Pending`, `In Progress`, `Resolved`)
- `sort` - sort by creation time: `asc` (oldest first) or `desc` (newest first, default)

Example: `GET /api/complaints?status=Pending&category=Laboratory&sort=asc`

Example requests:

```http
POST /api/complaints
Content-Type: application/json

{
  "studentName": "Akshay Sheoran",
  "rollNumber": "CSE12",
  "email": "akshay@example.com",
  "category": "Laboratory",
  "location": "Block A, Lab 3",
  "description": "Two computers in Lab 3 are not working."
}
```

```http
PUT /api/complaints/<id>
Content-Type: application/json

{
  "status": "In Progress"
}
```

### Response Status Codes

- `200` - Request successful
- `201` - Complaint created
- `400` - Validation error or invalid complaint id
- `404` - Complaint or route not found
- `500` - Internal server error

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusComplaintDB?retryWrites=true&w=majority
MONGO_DB_NAME=CampusComplaintDB
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

Copy the `.env.example` files in each folder and fill in your own values. Do not commit `.env` files to GitHub.

## Local Setup and Execution

Prerequisites: Node.js 18+, npm, and a MongoDB Atlas connection string (or local MongoDB).

### 1. Backend

```bash
cd backend
npm install
# create .env from .env.example and set MONGO_URI
npm start
```

Backend runs on `http://localhost:5000`.

Optional: seed sample complaints (only when the collection is empty):

```bash
cd backend
npm run seed
```

### 2. Frontend

```bash
cd frontend
npm install
# create .env from .env.example if needed (defaults to http://localhost:5000/api)
npm run dev
```

Frontend runs on `http://localhost:5173`.

### Root helper scripts

From the project root:

```bash
npm run install:all      # install backend + frontend dependencies
npm run dev:backend      # start backend with nodemon
npm run start:backend    # start backend with node
npm run dev:frontend     # start Vite dev server
npm run build:frontend   # production build of frontend
npm run seed             # seed sample complaints into MongoDB
```

### 3. Production build (frontend)

```bash
cd frontend
npm run build
npm run preview
```

## Deployment on Render

Both services match the included `render.yaml` Blueprint (`render blueprints validate render.yaml` passes). Secrets such as `MONGO_URI` are configured in the Render dashboard and are never committed.

Two services are used:

1. **Backend Web Service**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables: `MONGO_URI`, `MONGO_DB_NAME=CampusComplaintDB`, `CORS_ORIGIN=<frontend URL>`
2. **Frontend Static Site**
   - Root directory: `frontend`
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
   - Environment variable: `VITE_API_URL=<backend URL>/api`
   - Rewrite rule: `/*` → `/index.html` (for React Router client-side routes)

## GitHub Submission

```bash
git init
git add .
git commit -m "Initial commit: Campus Facility Complaint Management System"
git branch -M main
git remote add origin https://github.com/akshaysheoranofficial/fsd3-mt2.git
git push -u origin main
```

`node_modules`, build output, and `.env` files are excluded using `.gitignore`.
