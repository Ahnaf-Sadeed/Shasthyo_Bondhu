# স্বাস্থ্য বন্ধু (Shasthyo Bondhu)

A local React + Vite interactive prototype for a Bangladesh-focused outpatient care and patient education workflow.

## Run in VS Code

1. Extract this folder.
2. Open the extracted `ShusthoSetu` folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite, usually `http://localhost:5173`.

## Logo replacement

The logo is loaded from:

`public/assets/logo.webp`

To change it later, replace that file with another image and keep the same filename (`logo.webp`). No React code changes are required. Recommended: square PNG or WebP with a clear background.

## Demo logins

- Doctor BM&DC demo IDs: `BMDC-A-48219`, `BMDC-A-59104`, `BMDC-A-31782`
- Doctor PIN: `1234`
- Patient PIN: `1234`

## Updated workflows

- Doctor can set a patient's next appointment date and follow-up reason.
- Kiosk starts with a simulated prescription / QR scan, then requires patient PIN before showing health information.
- After login, kiosk explains the recorded purpose and instructions for each medicine.
- Kiosk shows a Breakfast / Lunch / Dinner medicine timetable and print action.
- Kiosk explains the general purpose of a pending lab test and clearly states that a test order is not a diagnosis.
- Patient portal shows the next appointment countdown.
- Patient portal has a printable medicine timetable and a 14-day completion checklist.
- Branding is now **স্বাস্থ্য বন্ধু**, with the logo loaded from `public/assets/logo.webp`.
- Creator credit: **Made by Ahnaf Sadeed**.

## Important clinical and technical limitations

This is a front-end demonstration only. OCR, BM&DC authentication, PIN verification, audit records, QR identity, and patient data are simulated or client-side. Do not enter real patient information or use the prototype to make clinical decisions.

The timetable is an illustrative presentation of saved prescription fields. It does not infer a safe dose or exact meal schedule from symptoms. Exact medicine timing and duration must come from the prescriber's instructions. Lab explanations describe common uses of tests and must not be interpreted as diagnoses. A production system needs clinician-approved structured orders, validated medical content, a secure backend, access controls, server-side session expiry, and clinical safety review.

## Production architecture direction

- React front end
- Django REST Framework API
- PostgreSQL
- Server-side authentication and Argon2id password hashing
- Cryptographically random opaque QR identifiers
- Validated OCR with human review
- Secure encrypted transport and storage
- Auditable access controls and approved interoperability
