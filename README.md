# CivicFlow SA

CivicFlow SA is a standalone citizen experience and queue management MVP for public service offices. It reduces physical queues and waiting times while staying API-ready for future government, identity verification, biometric, and appointment integrations.

## Stack

- Next.js 15 App Router
- TypeScript
- TailwindCSS 4
- ShadCN-style UI primitives
- Firebase Authentication, Firestore, Cloud Functions, and FCM-ready notification helpers

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app runs in demo mode until Firebase environment variables are added from `.env.example`.

## Routes

- `/dashboard/citizen`
- `/dashboard/staff`
- `/dashboard/manager`
- `/dashboard/admin`
- `/login`
- `/api/tickets`
- `/api/appointments`
- `/api/integrations`

## Firestore Collections

- `users`
- `branches`
- `services`
- `appointments`
- `tickets`
- `notifications`
- `documents`
- `staff_notes`
