# Shaikat Zaman Shipon - Portfolio

A personal portfolio built with React and Vite. The project now includes a Node.js/Express API and a Clever Cloud MySQL-backed contact management system.

## Run the frontend

```bash
npm install
npm run dev
```

Run the API in a second terminal:

```bash
npm run server:dev
```

Vite forwards `/api` requests to the local Express server on port 5000.

## Admin dashboard

Open `/admin` on the running site. Configure `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` in `.env` before signing in. Follow [CONTACT_ADMIN_SETUP.md](./CONTACT_ADMIN_SETUP.md) for the Clever Cloud MySQL setup and deployment steps.

## Main files

- `src/App.jsx` - public portfolio and contact form
- `src/AdminApp.jsx` - private contact inbox and social links dashboard
- `src/App.css` - portfolio and public contact form styles
- `src/Admin.css` - admin dashboard styles
- `src/PortfolioPolish.css` - portfolio refinements, galleries, ventures and experience styling
- `server/index.js` - Express API, validation, rate limits and admin routes
- `server/db.js` - Clever Cloud MySQL pool, table creation and initial social-link seed
- `server/security.js` - scrypt password verification and signed admin sessions

## Contact system

The public form accepts name, email, enquiry reason, project type, selected services and a message. Form submissions are stored in the `contact_messages` table. The admin dashboard can search, read, mark unread and delete submissions.

Social links are managed through CRUD in the dashboard and are loaded by the public portfolio from MySQL. The original GitHub, LinkedIn, YouTube and Facebook links are seeded on first API startup.

## Build

```bash
npm run build
```

For deployment options and environment variables, see [CONTACT_ADMIN_SETUP.md](./CONTACT_ADMIN_SETUP.md).
