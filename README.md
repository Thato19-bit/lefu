# Career Guidance & Employment Integration Platform (Demo)

This repository contains a starter full-stack project for the B/DIWA2110 assignment.
It includes:

- Frontend: React (Vite) with Firebase Authentication (email/password) and Firestore usage.
- Backend: Node + Express with Firebase Admin SDK hooks (example endpoints) and file upload endpoint.

## What I implemented for you now
- React app with register/login (Firebase email/password)
- FirebaseProvider that wraps the app and exposes `register`, `login`, `logout`, and `user`.
- Dashboard placeholder.
- Node/Express backend with `/verifyToken` and `/upload/transcript` endpoints.
- Instructions below to connect to Firebase and run locally.

## Setup (Frontend)

1. Create a Firebase project at https://console.firebase.google.com
2. Enable **Email/Password** sign-in method in Authentication.
3. Create a Web app in Firebase and copy the firebase config (apiKey, authDomain, etc.)
4. In `frontend`, create a `.env` file with the following (replace values):
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
5. Install and run frontend:
```
cd frontend
npm install
npm run dev
```

## Setup (Backend)

1. In the Firebase console, create a service account and download the JSON file.
2. Place the file at `backend/serviceAccountKey.json`.
3. Install and run backend:
```
cd backend
npm install
npm start
```

## Next steps / Advanced features you can add
- Role-based routing (student, institute, company, admin).
- Firestore data models for institutions, faculties, courses, applications, companies, jobs.
- Server endpoints to manage admissions, automated applicant filtering.
- Notifications (FCM) for job matches.
- File storage integration with Firebase Storage + secure download URLs.
- Pagination, search, and filters for institutions and jobs.
- CI/CD: GitHub Actions to deploy frontend to Vercel and backend to Cloud Run.

## Deliverables
Push this folder to a GitHub repo, connect your Firebase credentials, and host the frontend (Vercel) and backend (Cloud Run / Heroku / Render).

Good luck — I scaffolded the working auth and basic API to get you started.
