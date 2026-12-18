# Tree House High School — React + Tailwind CSS Website

## Development & Build
- `npm install` — install dependencies
- `npm run dev` — start local dev server
- `npm run build` — build production bundle in `dist/`
- `npm run preview -- --port 4173` — preview production build
- `npm run lint` — run `oxlint`

## Form Endpoint Configuration
All forms route through `src/services/formService.js` and `src/config/campuses.js`:
1. Set `VITE_FORM_ENDPOINT` in `.env` (e.g., Formspree, EmailJS, or your own REST API).
2. Each submission includes `routedToEmail` and `routedToCampus` based on `CAMPUS_CONFIG` in `src/config/campuses.js`.
3. Update campus email addresses, phone numbers, WhatsApp numbers, and coordinates in `src/config/campuses.js`.
