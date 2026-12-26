# WellCare AI — Public frontend demo

Complete original WellCare AI frontend with public access to the Patient, Doctor and Caregiver dashboards. No login or backend is needed. The Switch Dashboard dropdown below Contact Us (inside the mobile menu on smaller screens) switches between the original dashboard routes. The UI includes Medicines, Prescriptions (including an explicitly labeled sample OCR review), Reminders, voice/text assistant, patient details, link/unlink controls, alerts, adherence charts, and report export controls.

All displayed healthcare records and user identities are fictional, including the realistic Indian names. Profile and patient email addresses use the reserved example.com domain, not real personal addresses. The medication fixture is permanent: duration_days is display-only, active/inactive flags stay fixed, and records never expire or disappear. Reminder dates and history are generated relative to the current visit, keeping the demo populated even when revisited months or years later. Backend-dependent actions remain visible and show a demo notice instead of sending files, accessing the microphone, saving changes, or pretending an action succeeded. The original API implementation and authentication code are kept in source for future development; the public build deliberately disables them (`src/lib/public-demo.ts`).

## Run locally
```bash
npm ci
npm run dev
```

## Production build and preview
```bash
npm run build
npm run preview
```

## Deploy the frontend to Vercel
1. Extract this archive, then upload the entire frontend folder contents to a GitHub repository (not node_modules).
2. Import that repository into Vercel. Use the Vite preset and select the folder containing package.json.
3. The included vercel.json sets npm ci, npm run build, dist, and SPA routing for direct dashboard links. No API environment variable is required for this public demo.
4. Deploy and share the resulting URL.

The original TanStack Start configuration is preserved in vite.start.config.ts for future backend-connected development; the default build is now a static React/Vite single-page application. Never treat public role switching as authentication or use this demo with real patient data.

## Contact and logo
- Developer names, roles and emails: src/lib/team.ts
- Favicon: public/favicon.png (existing WellCare icon until the new logo is provided)

Generated output, dependencies, local caches and private keys are excluded.
