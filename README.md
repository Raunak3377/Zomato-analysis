# Institute CRM SaaS (Firebase)

A multi-module single-tenant CRM for coaching institutes.

## Features
- Email/password authentication with persistent sessions.
- Per-user Firestore namespace under `users/{uid}`.
- CRUD for Courses, Batches, Students, Payments.
- Callable Cloud Function `createFeePlan` for fee-plan/installment generation.
- Firestore trigger `applyPayment` to allocate payment into oldest dues first.
- Dashboard cards + monthly revenue chart.
- Mobile responsive SaaS layout.

## Setup
1. Install dependencies:
   - `npm install`
   - `cd functions && npm install && cd ..`
2. Copy env:
   - `cp .env.example .env`
3. Fill Firebase web config variables in `.env`.
4. Login Firebase CLI and set project.
5. Deploy rules/functions:
   - `firebase deploy --only firestore:rules,functions`
6. Run frontend:
   - `npm run dev`

## Security
Use `firestore.rules` with strict tenant scoping:

```rules
match /users/{userId}/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
```

## Data Model
Collections under `users/{uid}`:
`students`, `courses`, `batches`, `fee_plans`, `installments`, `payments`, `profile`.

## Financial Logic
- Frontend creates payment docs only.
- Installment mutation is server-only via `applyPayment` trigger.
- Fee calculation and installment generation is server-only via callable function.
