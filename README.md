# Crowd Management Dashboard

A responsive React dashboard for viewing site occupancy, visitor demographics, and individual crowd entries. The app uses a REST API for analytics and site data, and Socket.IO for live occupancy updates and alerts.

**Live demo:** [add your deployed URL here]

## Screenshots

| Login | Overview |
| --- | --- |
| <img src="https://github.com/user-attachments/assets/b2e7c906-71da-4015-bee3-81bc583460ed" alt="Login screen" width="480" /> | <img src="https://github.com/user-attachments/assets/c4cfbeee-3fcd-4d60-af72-af24b7979e7f" alt="Overview dashboard" width="480" /> |

| Crowd entries | Alerts |
| --- | --- |
| <img src="https://github.com/user-attachments/assets/c75461ab-1da5-41cc-8a6a-2150fec08062" alt="Crowd entries page" width="480" /> | <img src="https://github.com/user-attachments/assets/6cfc19e6-4b2f-456a-98fe-a9a7aca903f9" alt="Alerts drawer" width="480" /> |

## Features

- **Overview dashboard:** live occupancy, footfall, dwell time, occupancy trend, and demographic charts, each with a comparison against the previous day.
- **Crowd entries:** paginated visitor entry and exit records. Desktop uses a table; mobile and tablet use compact cards.
- **Site selection:** choose a site to view its analytics. Date ranges use the selected site's timezone.
- **Date filter:** switch between today and yesterday.
- **Live updates:** Socket.IO updates occupancy and adds new alerts. The top bar shows a red dot while alerts are unread.
- **Responsive layout:** collapsible desktop navigation and an overlay navigation drawer on smaller screens.
- **Session handling:** expired or invalid tokens are removed and protected routes redirect to the login page.

## Tech stack

- React and Vite
- React Router (route guards for protected pages)
- Redux Toolkit (auth, sites, overview, entries, alerts)
- Tailwind CSS
- Recharts (occupancy and demographic charts)
- Socket.IO client (live occupancy and alerts)

## Requirements

- Node.js and npm
- Access to the Crowd Management API and Socket.IO service
- A login for the API (use the credentials provided with the assignment)

## Run locally

From the project directory:

```bash
cd crowd_management
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### API configuration

The REST API defaults to:

```text
https://hiring-dev.internal.kloudspot.com/api
```

To use another API base URL, create `crowd_management/.env.local` with:

```env
VITE_API_BASE_URL=https://your-api-host.example/api
```

Restart the Vite server after changing environment variables. The Socket.IO URL is currently configured separately in `src/services/socket.js`.

### Live events

Live occupancy and alerts come from the backend simulation. If they do not update, start it with `POST /api/sim/start` (for example from the Swagger page) and keep the dashboard open.

## Available scripts

Run these from `crowd_management/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Routes

| Route | Page | Access |
| --- | --- | --- |
| `/login` | Sign in | Public; redirects to the dashboard when already signed in. |
| `/dashboard` | Overview and analytics | Requires an authenticated session. |
| `/entries` | Crowd entry and exit records | Requires an authenticated session. |

Any other path redirects to `/dashboard`.

## API usage

`src/services/api.js` adds the bearer token and selected site where needed. The app uses these endpoints:

- `POST /auth/login` - authenticate a user.
- `GET /sites` - load available sites.
- `POST /analytics/occupancy` - hourly occupancy buckets.
- `POST /analytics/footfall` - visitor footfall.
- `POST /analytics/dwell` - average dwell time.
- `POST /analytics/demographics` - hourly male and female buckets.
- `POST /analytics/entry-exit` - paginated visitor records.

The dashboard requests occupancy, footfall, dwell, and demographic data for the selected date, plus the previous day for comparisons. Entry records are requested in pages of 10.

## Socket events

| Event | Used for |
| --- | --- |
| `alert` | Adds an entry or exit alert to the alerts drawer. |
| `live_occupancy` | Updates the Live Occupancy number (only while viewing today). |

The server sends events for every site, so the app ignores events that do not belong to the selected site.

## How the numbers are calculated

- **Date ranges:** "Today" and "Yesterday" run from 00:00 to 23:59:59 in the selected site's timezone and are sent to the API as epoch milliseconds (`fromUtc`, `toUtc`).
- **Live Occupancy:** the occupancy for the current hour, then updated by `live_occupancy` events. Its comparison uses the same hour on the previous day.
- **Footfall and dwell comparisons:** the percentage change against the previous day, `(current - previous) / previous x 100`. The wording and arrow direction (more/less) follow the sign of the change.
- **Occupancy chart:** hourly averages. Hours before the site has any data are hidden, and future hours are left empty so the line stops at the LIVE marker.
- **Demographics:** the donut shows each gender's share of the day so far; the line chart shows hourly male and female counts.
- **Dwell time (table):** shown as hours and minutes, with `--` for visitors who have not exited yet.

## Session and live events

Authentication data is stored under `crowd-management-auth` in local storage and sent as an `Authorization: Bearer` header, which is the scheme the API documents. The selected site ID is stored under `crowd-management-site-id`. Tokens are never logged.

If an authenticated API request returns HTTP 401 or reports an invalid or expired token, or the live socket reports an invalid or expired token, the app removes the saved auth data and clears the Redux auth state. The route guard then redirects the user to `/login`. Users can also open the alerts drawer from the bell; opening it marks existing alerts as read.

## Deployment

The app is a static single-page build (`npm run build` creates `dist/`). Because it uses client-side routing, the host must send every path to `index.html`, otherwise refreshing `/dashboard` returns a 404.

- **Netlify:** add `public/_redirects` containing `/*  /index.html  200`.
- **Vercel:** add `vercel.json` containing `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.

Set `VITE_API_BASE_URL` in the host's environment settings if you use a different API. The API must allow requests from the deployed origin (CORS).

## Project structure

```text
src/
|-- components/       Shared controls, layout, and chart components
|-- hooks/            Realtime Socket.IO hook
|-- layouts/          Authentication and dashboard shells
|-- lib/              Date, analytics, and alert formatting helpers
|-- pages/            Login, overview dashboard, and crowd entries
|-- redux/            Redux store and feature slices
|-- services/         REST API, session, and Socket.IO clients
`-- assets/           Images and custom SVG icons
```

## Known limitations

- The language switch (En / Arabic) changes the toggle only; translations and right-to-left layout are not implemented.
- The Figma file shows fixed sample data; the app shows real values, so numbers will differ.
- Visitor photos are not provided by the API, so the entries table shows initials instead.
- The token is kept in local storage, which is simple but readable by scripts on the page. An HttpOnly cookie set by the server would be safer, but the API uses bearer tokens.
