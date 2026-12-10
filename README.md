<div align="center">
  <h1>Personal Portfolio Platform</h1>
  <p><strong>A modern, component-driven portfolio website with a dynamic content layer and a private administration console.</strong></p>
  <p>
    <a href="https://shaikatzaman.com.bd/"><strong>Live Website</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/shaikat-zaman/shaikatzaman">Source Repository</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs&logoColor=white" alt="Node.js 20+" />
    <img src="https://img.shields.io/badge/Express-4-222222?logo=express&logoColor=white" alt="Express 4" />
    <img src="https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white" alt="MySQL" />
  </p>
</div>

---

## Overview

This repository contains a responsive portfolio website built to present software projects, technical capabilities, research interests, experience, and selected creative work in one place. It combines a React single-page frontend with an Express REST API, a MySQL database, and a protected admin area.

The interface follows an editorial visual style: generous spacing, expressive typography, restrained motion, a green accent palette, and light/dark themes. Content is organised into reusable React components, while most portfolio entries are maintained in a central data module.

## What the website includes

### Portfolio experience

- **Hero and video résumé** — introductory section with a Cloudinary-hosted video, responsive video frame, and user-controlled audio.
- **About and capabilities** — overview content, a personal photo archive, and a structured presentation of services and technical focus areas.
- **Ventures and projects** — a featured venture panel and project cards with descriptions, technology tags, status labels, screenshots, and external links where available.
- **Skills and research** — grouped technology skills and a dedicated research section.
- **Education, experience, and recognition** — timeline-based academic information, work/merchant roles, and achievement cards.
- **Content and activities** — embedded video content, activity photography, volunteering, and training items.
- **Contact area** — a structured contact form, map, email action, and social links.
- **Responsive navigation** — section anchors, mobile navigation, and a light/dark theme toggle.

### Selected project showcase

The portfolio data currently includes entries such as:

| Project | Focus | Current presentation |
|---|---|---|
| DIU DealZone | Full-stack campus marketplace | Live project |
| bChat | Connected digital ecosystem | Live platform |
| FlagShip | Feature flags and gradual rollouts | In development |
| DIU Class Plan | Student routine platform | Live project |
| Remove Drug | Reporting and moderation workflow | Live project |
| KYC Verification | Identity and account verification prototype | Prototype |
| AI Overthinking Analyzer | Reflective AI concept and interface | Early prototype |
| DIU Smart Transport | Database-driven transport workflow | Academic build |
| Compiler Phase Solver | Interactive compiler learning tool | Academic build |
| Campus Mail Hub | Mail server and web application | Project build |

Project descriptions, labels, technologies, images, and links are maintained in `src/data/portfolioData.js`.

## Administration and data management

A separate admin interface is available at `/admin`.

- Review incoming contact messages.
- Search messages and filter them by read/unread status.
- Mark messages as read or unread, and delete messages.
- View message and social-link summary information.
- Create, edit, reorder, enable/disable, and delete public social links.

The public contact form stores submissions in MySQL through the Express API. Public social links are loaded from the API, with the locally defined links available as a fallback if the API cannot be reached.

## Technology stack

| Layer | Technologies | Responsibility |
|---|---|---|
| Frontend | React 19, Vite 7, JavaScript, custom CSS | Page composition, responsive UI, and client interactions |
| Motion and icons | Framer Motion, GSAP, React Icons | UI animation and iconography |
| Backend | Node.js, Express 4 | REST API and server-side application logic |
| Database | MySQL, `mysql2` | Contact messages and editable social-link records |
| Security | Helmet, CORS, `express-rate-limit`, Node.js crypto | Security headers, origin policy, request throttling, password verification, and signed sessions |
| Deployment | Vercel, Railway, Clever Cloud MySQL | Frontend hosting, API hosting, and managed database |
| Media | Cloudinary, YouTube embeds | Video résumé, visual assets, and selected video content |

## Application architecture

```mermaid
flowchart TD
    V[Visitor's browser] --> F[React + Vite frontend on Vercel]
    F -->|/api/* requests| A[Express REST API on Railway]
    A --> D[(MySQL database)]
    M[Protected admin interface] -->|Authenticated API requests| A
```

The frontend and API are deployed separately. In production, Vercel rewrites `/api/*` requests to the Railway API service, while the Express application handles database operations and protected admin endpoints.

## Project structure

```text
.
├── public/
│   ├── routine/                 # Standalone routine utility page
│   ├── tv/                      # Standalone links/support page
│   ├── favicon.svg
│   └── sitemap.xml
├── server/
│   ├── config.js               # Environment-based server configuration
│   ├── db.js                   # MySQL pool and database initialization
│   ├── index.js                # Express API and route definitions
│   ├── security.js             # Password and admin-session utilities
│   └── scripts/
│       └── create-admin-hash.js
├── src/
│   ├── assets/                 # Portfolio, project, experience, and activity media
│   ├── components/             # Reusable page sections and UI components
│   ├── data/
│   │   └── portfolioData.js    # Portfolio content and presentation data
│   ├── AdminApp.jsx            # Admin interface
│   ├── Admin.css               # Admin styles
│   ├── App.jsx                 # Main portfolio application
│   ├── App.css                 # Main application styles
│   ├── PortfolioPolish.css     # Layout and visual refinements
│   └── index.css               # Global styles
├── .env.example                # Environment variable template
├── CONTACT_ADMIN_SETUP.md      # Admin and contact setup notes
├── PROJECT_STRUCTURE.md        # Additional structure notes
├── package.json
└── vite.config.js
```

## Run locally

### Requirements

- Node.js 20 or newer
- npm
- A reachable MySQL database for the contact form and admin features

### 1. Get the source and install dependencies

```bash
git clone https://github.com/shaikat-zaman/shaikatzaman.git
cd shaikatzaman
npm install
```

### 2. Configure the environment

Create a local environment file from the supplied template.

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux**

```bash
cp .env.example .env
```

Fill in the database connection and server-side authentication values described in `.env.example`. Use unique secrets for local development. Do not commit `.env`, database passwords, password hashes, or session secrets.

The backend expects the MySQL connection settings (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`) and the admin authentication settings to be configured before the protected admin features are used. The server also uses the configured frontend-origin allow-list.

### 3. Start the API

In one terminal:

```bash
npm run server
```

For automatic server restarts during backend development:

```bash
npm run server:dev
```

The API uses the configured `PORT` value, defaulting to port `5000` when no value is supplied. On startup, the server initializes its database requirements before listening for requests.

### 4. Start the frontend

In a second terminal:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### 5. Prepare the admin password hash

Use the included helper to generate a password hash for the server-side admin configuration:

```bash
npm run admin:hash
```

Follow the helper's prompts and place the resulting hash in the appropriate environment variable. Keep the original password and all generated secrets out of source control.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the Express API |
| `npm run server:dev` | Start the API with Node.js watch mode |
| `npm run build` | Create the production frontend build in `dist/` |
| `npm run preview` | Preview the production frontend build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run admin:hash` | Generate an admin password hash |
| `npm start` | Start the Express server |

## API overview

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/api/health` | Check API and database availability | Public |
| `POST` | `/api/contact` | Submit a contact message | Public, rate-limited |
| `GET` | `/api/social-links` | Retrieve active public social links | Public |
| `POST` | `/api/admin/login` | Authenticate an admin session | Public, rate-limited |
| `GET` | `/api/admin/overview` | Retrieve admin dashboard summary | Admin |
| `GET` | `/api/admin/messages` | Search and list contact messages | Admin |
| `PATCH` | `/api/admin/messages/:id/read` | Update a message's read status | Admin |
| `DELETE` | `/api/admin/messages/:id` | Delete a contact message | Admin |
| `/api/admin/social-links` | `GET`, `POST` | List or create social links | Admin |
| `/api/admin/social-links/:id` | `PUT`, `DELETE` | Update or delete a social link | Admin |

## Security considerations

The backend includes several application-level safeguards:

- Helmet security headers and a Content Security Policy.
- CORS origin allow-list for approved frontend origins.
- Request body size limits and server-side input validation.
- Parameterised MySQL queries for database operations.
- Rate limiting on contact submissions and admin login attempts.
- Scrypt-based password verification and HMAC-signed admin session tokens.
- Admin-only middleware for protected message and social-link management endpoints.

These controls reduce common application risks but do not replace secure deployment configuration, dependency updates, database backups, monitoring, or an independent security review. Keep all credentials in deployment environment variables and never publish a real `.env` file.

## Deployment notes

The current deployment is split across three services:

1. **Vercel** builds and serves the React frontend.
2. **Railway** runs the Express API.
3. **Clever Cloud MySQL** stores application data.

For a Vercel deployment, use `npm run build` as the build command and `dist` as the output directory. The `/api/*` rewrite must point to the deployed API service. Configure the API's database credentials, admin authentication values, and allowed frontend origins in the Railway service environment. Never place backend secrets in `VITE_` variables, since Vite-exposed variables are included in the browser build.

After changing frontend environment variables or deployment rewrites, create a new deployment so the updated build configuration is applied.

## Maintenance

- Update portfolio entries and project links in `src/data/portfolioData.js`.
- Add or replace static media in the appropriate folder under `src/assets/` and update its import in the data module.
- Keep reusable visual sections inside `src/components/` rather than duplicating markup in `App.jsx`.
- Run `npm run lint` and `npm run build` before pushing changes.
- Keep `.env.example` current when required environment variables change, but use placeholders only.

---

<div align="center">
  <sub>Built as a modular portfolio and content platform.</sub>
</div>
