<<<<<<< HEAD
# MediTrack

MediTrack is a beginner-friendly MERN application for organizing medicine schedules and viewing simple, in-app reminder labels. It supports individual accounts, private medicine records, and a responsive dashboard.

> **Important:** MediTrack is an educational reminder tool only. It is not medical advice, a treatment-management system, or a replacement for instructions from a qualified healthcare professional. It does not send notifications.

## Objectives

- Practice building a full-stack application with React, Express, MongoDB, and Node.js.
- Provide account registration and login with hashed passwords and JWT-protected routes.
- Let each signed-in user manage only their own medicine schedule.
- Display upcoming, due, missed, and taken labels based on the saved date and time.

## Features

- Register, sign in, and log out.
- Passwords are hashed with bcryptjs; authenticated API routes use JWT.
- Add, view, edit, and delete medicine entries.
- Mark an entry as taken manually. MediTrack never marks it taken automatically.
- Dashboard totals and filters for all medicines, due now, upcoming, missed, and taken.
- Reminder labels refresh when the dashboard opens and every minute while it is open.
- Responsive layout for desktop, tablet, and mobile.
- Clear loading, success, and error states.

## Technologies

**Frontend:** React 18, Vite, JavaScript, HTML, CSS, React Router DOM, Fetch API  
**Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs

## Project structure

```text
medicine-reminder-mern/
├── client/
│   ├── src/
│   │   ├── components/       # Layout, forms, badges, cards, and route guard
│   │   ├── context/          # Authentication state
│   │   ├── pages/            # Login, registration, dashboard, medicine forms
│   │   ├── utils/            # API client and reminder status helpers
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── server/
│   ├── config/               # MongoDB connection
│   ├── controllers/          # Authentication and medicine handlers
│   ├── middleware/           # JWT authentication and error handling
│   ├── models/               # User and Medicine schemas
│   ├── routes/               # REST API routes
│   ├── utils/                # Validation and async helpers
│   ├── .env.example
│   ├── app.js
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js 20.19 or newer and npm (required by the current Mongoose release).
- A MongoDB Atlas cluster, or another MongoDB connection string.
- VS Code (recommended).

## Installation

Open the project folder in VS Code, then use two integrated terminals.

### 1. Configure the backend

In **Terminal 1**:

```powershell
cd server
Copy-Item .env.example .env
npm install
```

Edit `server/.env` and set your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret_at_least_32_characters
```

Keep the real `.env` file private; it is excluded by `.gitignore`.

### 2. Configure the frontend

In **Terminal 2**, from the project root:

```powershell
cd client
Copy-Item .env.example .env
npm install
```

The default `VITE_API_URL` points to `http://localhost:5000/api`. Change it in `client/.env` only if your backend uses a different address.

## MongoDB Atlas setup

1. Create a MongoDB Atlas account and a cluster.
2. Create a database user and save its username and password securely.
3. In **Network Access**, allow the IP address of the computer running the backend.
4. Choose **Connect → Drivers**, copy the Node.js connection string, replace its username, password, and database name, and put it in `MONGO_URI` in `server/.env`.
5. Do not commit credentials or add real secrets to `.env.example`.

## Run the application in VS Code

Start the backend first, then the frontend. Leave both terminals running.

**Terminal 1 — backend (from the project root):**

```powershell
cd server
npm run dev
```

The API starts at `http://localhost:5000`. Verify it at `http://localhost:5000/api/health`.

**Terminal 2 — frontend (from the project root):**

```powershell
cd client
npm run dev
```

Open the Vite URL printed in Terminal 2, normally `http://localhost:5173`. Create an account and add a medicine to get started.

## Environment variables

### `server/.env`

| Variable | Purpose |
| --- | --- |
| `PORT` | Backend HTTP port (defaults to `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Private signing secret; use a long random value (at least 32 characters) |
| `CLIENT_URL` | Optional frontend origin for CORS (defaults to `http://localhost:5173`) |

### `client/.env`

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL (defaults to `http://localhost:5000/api`) |

## API endpoints

Successful requests and errors return JSON. Protected endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | API health check |
| `POST` | `/api/auth/register` | No | Create an account (`name`, `email`, `password`, `confirmPassword`) |
| `POST` | `/api/auth/login` | No | Sign in (`email`, `password`) |
| `POST` | `/api/medicines` | Yes | Create a medicine (`medicineName`, `dosage`, `date`, `time`, optional `notes`) |
| `GET` | `/api/medicines` | Yes | List the signed-in user's medicines |
| `GET` | `/api/medicines/:id` | Yes | Read one of the signed-in user's medicines |
| `PUT` | `/api/medicines/:id` | Yes | Update medicine fields |
| `DELETE` | `/api/medicines/:id` | Yes | Delete a medicine |
| `PATCH` | `/api/medicines/:id/taken` | Yes | Manually mark a medicine as taken |

Medicine dates use `YYYY-MM-DD`; times use 24-hour `HH:mm`. The API scopes all medicine reads and mutations to the authenticated user.

## Reminder labels

- **Upcoming:** pending and scheduled in the future.
- **Due now:** pending and within the minute beginning at its scheduled time.
- **Missed:** pending and one minute or more past its scheduled time.
- **Taken:** explicitly marked taken by the user.

These are informational UI labels calculated using the browser's local time. No background job or notification service is involved.

## Testing and production build

From `client/`, check that the frontend compiles:

```powershell
npm run build
npm test
```

From `server/`, run the backend validation tests and start the API with valid environment variables:

```powershell
npm test
npm run dev
```

Then open `http://localhost:5000/api/health` and exercise registration, login, medicine creation, edit, delete, and mark-as-taken from the app. Confirm that a second account cannot see the first account's medicines.

## Screenshots

Add screenshots here after running the application, for example:

```text
![MediTrack dashboard](docs/screenshots/dashboard.png)
![Medicine form](docs/screenshots/medicine-form.png)
```

## GitHub and deployment

### Push the project to GitHub

1. Review `git status` and confirm `.env` files and credentials are not staged.
2. Create an empty repository on GitHub.
3. From the project root, initialize Git if needed, add the GitHub remote, and push your branch:

```powershell
git init
git add .
git commit -m "Build MediTrack medicine reminder app"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repository>.git
git push -u origin main
```

### Deploy

### Deploy to Vercel

The repository includes root Vercel configuration for a single deployment:

1. Import the repository in Vercel.
2. Leave the Framework Preset, build command, and output directory as detected from `vercel.json`.
3. Add `MONGO_URI` and `JWT_SECRET` in Project Settings → Environment Variables.
4. Use `/api` for `VITE_API_URL`, or leave it unset; the app defaults to same-origin `/api`.
5. Redeploy the project after adding environment variables.
6. Allow Vercel's serverless network to reach MongoDB in the MongoDB Atlas Network Access settings.

The frontend is built from `client/`, while Express routes under `/api/*` are handled by `api/index.js`. `PORT` is not required on Vercel.

This project does not include SMS, email, or push reminders.
=======
# medicine-reminder-mern
>>>>>>> 6cf9233861f0e820b1cfe73167779bb246a355f1
