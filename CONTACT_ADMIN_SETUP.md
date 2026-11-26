# Contact Form & Admin Dashboard Setup

This project keeps the existing React/Vite portfolio and adds a small Express API backed by Clever Cloud MySQL.

## Features added

- Public contact form with name, email, radio choices, project-type dropdown, service checkboxes, message textarea and submit button.
- Server-side validation, message length limits, a honeypot field and a rate limit on submissions.
- Contact submissions saved in the `contact_messages` MySQL table.
- Private `/admin` dashboard with login, message search, read/unread status, message details, reply-by-email link and delete action.
- Social-link CRUD in the dashboard. New, edited, hidden and deleted links are saved in MySQL and the public portfolio reads the active links from the API.
- Original GitHub, LinkedIn, YouTube and Facebook links are inserted automatically on the first server start. Existing links are not re-inserted on later starts.
- Admin password stored as a scrypt hash in environment variables. Admin session tokens are HMAC-signed and expire after 12 hours.

## 1. Install dependencies

Use Node.js 20 or newer. From the project root:

```bash
npm install
```

The install also updates `package-lock.json` with the API dependencies.

## 2. Configure Clever Cloud MySQL

Create or use the Clever Cloud MySQL add-on and copy its connection values into the project's local `.env` file. Start with:

```bash
cp .env.example .env
```

On Windows PowerShell, copy the file with:

```powershell
Copy-Item .env.example .env
```

Set these variables in `.env` or in the Clever Cloud application's Environment Variables:

| Variable | Value |
|---|---|
| `MYSQL_ADDON_HOST` | Clever Cloud MySQL host |
| `MYSQL_ADDON_PORT` | Clever Cloud MySQL port |
| `MYSQL_ADDON_USER` | Clever Cloud MySQL username |
| `MYSQL_ADDON_PASSWORD` | Clever Cloud MySQL password |
| `MYSQL_ADDON_DB` | Clever Cloud database name |
| `ADMIN_USERNAME` | Your chosen admin username |
| `ADMIN_PASSWORD_HASH` | Hash generated in step 3 |
| `SESSION_SECRET` | Long random secret generated in step 4 |
| `FRONTEND_ORIGINS` | Exact site origin(s), comma-separated |
| `PORT` | `5000` locally; Clever Cloud supplies a port at deploy time |
| `NODE_ENV` | `development` locally; `production` on the server |

The backend supports Clever Cloud's standard `MYSQL_ADDON_*` environment variables. It also accepts `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` for a local MySQL setup.

Never paste database credentials, password hashes or the session secret into frontend files, GitHub commits or public messages. Do not use a `VITE_` prefix for secrets.

## 3. Generate the admin password hash

Run this from the project root:

```bash
npm run admin:hash
```

Choose and confirm a strong password of at least 12 characters. Copy the generated `ADMIN_PASSWORD_HASH=...` line into `.env` and into the Clever Cloud environment variables. The password itself is not stored in the database.

## 4. Generate a session secret

Run:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Put the output in `SESSION_SECRET`. Use a different random value for each environment. Keep it private.

## 5. Run locally

Start the API in terminal 1:

```bash
npm run server:dev
```

Start the Vite frontend in terminal 2:

```bash
npm run dev
```

Vite proxies `/api` requests to `http://localhost:5000`, so local frontend requests use the same `/api` paths. The API creates the two required tables and inserts the original social links when it first connects to the database.

Open the portfolio at `http://localhost:5173` and the admin dashboard at:

```text
http://localhost:5173/admin
```

Check the API and database connection at `http://localhost:5000/api/health`.

## 6. Deploy as one application on Clever Cloud

This is the simplest deployment because the Express server can serve the built Vite site and the API from one origin.

1. Add the MySQL add-on to the Clever Cloud application and confirm its `MYSQL_ADDON_*` variables are available to the app.
2. Add the admin and session variables from the steps above.
3. Set `NODE_ENV=production` and set `FRONTEND_ORIGINS` to your exact portfolio origin, for example `https://shaikatzaman.com.bd,https://www.shaikatzaman.com.bd`.
4. Build command: `npm install --include=dev && npm run build`.
5. Run command: `npm run server`.
6. Make sure the app listens on the `PORT` value supplied by Clever Cloud.

When `NODE_ENV=production`, the Express server serves the files from `dist` and handles `/admin` as a frontend route. Leave `VITE_API_BASE_URL` blank for this same-origin deployment.

## 7. Deploy frontend and API separately (optional)

If the frontend remains on Vercel/Netlify and the API runs on Clever Cloud:

- Set `VITE_API_BASE_URL` to the public API base URL before building the frontend, for example `https://your-api.cleverapps.io` (no trailing slash).
- Set `FRONTEND_ORIGINS` on the API to the exact public website origins, separated by commas. Include both `https://shaikatzaman.com.bd` and `https://www.shaikatzaman.com.bd` only if both are configured to serve the site.
- Build and deploy the React frontend separately. The `/admin` path must be configured as an SPA fallback to `index.html` by the frontend host.

## Database tables

The API creates these tables automatically on start:

- `contact_messages`: sender, email, enquiry type, project type, selected services, message, read state and timestamps.
- `social_links`: label, URL, icon, display order, visibility and timestamps.

## Notes

- Contact submissions are stored in the admin inbox. This implementation does not send an email notification when a new form is submitted; use the dashboard to review new messages and the Reply button to open your email application.
- The current admin setup is for one owner account configured through environment variables. It is not a multi-user admin/user-management system.
- Keep the database backup enabled in Clever Cloud. Do not expose the MySQL host or credentials in the React app.
