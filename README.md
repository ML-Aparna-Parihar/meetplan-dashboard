# MeetPlan

MeetPlan is a responsive scheduling dashboard built with Next.js. It uses Google OAuth for sign-in and securely displays upcoming events from the authenticated user's primary Google Calendar.

## Key features

- Responsive dashboard for desktop, tablet, and mobile
- Google sign-in with read-only Calendar access
- Upcoming-event and today's-schedule views
- Timed and all-day event support
- Automatic access-token refresh using encrypted JWT sessions
- Connected, disconnected, empty, expired-session, and API-error states
- Server-side Calendar requests with no database required
- Local workspace search across routes, meetings, and Calendar collaborators
- Calculated meeting insights and device-local planning preferences

## Workspace routes

| Route | Purpose |
| --- | --- |
| / | Live dashboard, schedule, monthly calendar, and calculated insights |
| /meetings | Search and filter upcoming, today, pending, and past meetings |
| /calendar | Expanded monthly calendar with daily agendas |
| /availability | Device-local weekly availability preferences |
| /meeting-types | Google Calendar event templates |
| /contacts | Temporary contacts derived from sanitized Calendar participants |
| /analytics | Calculated meeting activity and response summaries |
| /integrations | Google Calendar connection and permission status |
| /team | Upcoming, recent, and historical Calendar collaborators |
| /billing | Honest free-workspace and calculation information |
| /settings | Device-local hourly-rate and refresh preferences |

## Calendar data and local calculations

- Live meetings, schedules, indicators, collaborators, and analytics come from sanitized Google Calendar data.
- **Meeting Hours** totals valid timed meetings for the month while excluding all-day, free, declined, malformed, and unusually long Calendar blocks.
- **Estimated Revenue** multiplies Meeting Hours by a browser-local hourly rate. It is an estimate only and is not received income.
- Availability, hourly rate, and refresh preferences are stored only in the current browser.
- MeetPlan has no checkout, payment processing, or real billing integration.

## Technology stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- Auth.js / NextAuth
- Google Calendar REST API
- Lucide React icons

## Project structure

```text
src/
  app/                  Routes, server actions, metadata, and global styles
  components/
    dashboard/          Dashboard cards and calendar views
    layout/             Sidebar and responsive navigation
  data/                 Disconnected-state presentation data
  lib/                  Event formatting and Google Calendar service
  types/                Application and Auth.js TypeScript definitions
  auth.ts               Google provider, JWT session, and token refresh logic
```

## Local installation

1. Install Node.js 20 or newer.
2. Clone the repository and enter its directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env.local`.
5. Complete the Google Cloud setup below and add the local values to `.env.local`.
6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:3000`.

## Environment variables

Never commit `.env.local`. The included `.env.example` contains safe placeholders only.

| Variable | Required | Purpose |
| --- | --- | --- |
| `AUTH_URL` | Local | Application origin. Use `http://localhost:3000` locally. |
| `AUTH_TRUST_HOST` | Local or trusted proxy | Set to `true` for local development or a trusted reverse proxy. Vercel is detected automatically. |
| `AUTH_SECRET` | Yes | A long random value used to encrypt Auth.js sessions. |
| `AUTH_GOOGLE_ID` | Yes | OAuth client ID created in Google Cloud. |
| `AUTH_GOOGLE_SECRET` | Yes | OAuth client secret created in Google Cloud. |

## Google Cloud setup

1. Create or select a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Open **APIs & Services → Library** and enable **Google Calendar API**.
3. Configure the **OAuth consent screen**:
   - Select the appropriate audience.
   - Add the application name and required contact information.
   - Add the Calendar events read-only scope.
4. Open **APIs & Services → Credentials**.
5. Create an **OAuth client ID** with application type **Web application**.
6. Add the exact local values:
   - Authorized JavaScript origin: `http://localhost:3000`
   - Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
7. Add the client ID and client secret to `.env.local`.
8. Generate a strong `AUTH_SECRET` using a trusted cryptographic password generator.

The application requests only identity scopes and:

```text
https://www.googleapis.com/auth/calendar.events.readonly
```

### Testing mode

When the Google OAuth consent screen is in **Testing** mode, only accounts added under **Test users** can complete sign-in. Add each reviewer as a test user or publish the consent screen when the application is ready for wider access.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimized production build. |
| `npm start` | Run the production build locally. |
| `npm run lint` | Check the code with ESLint. |

## Security notes

- OAuth credentials and tokens are never sent to dashboard components.
- Access and refresh tokens remain in an encrypted, HTTP-only Auth.js JWT session.
- Calendar data is fetched server-side with `cache: "no-store"`.
- Only a small, application-owned event shape reaches the interface.
- Calendar access is read-only; MeetPlan cannot create, update, or delete events.
- External meeting and event links open in a new tab with safe link attributes.

## Deploying to Vercel

1. Import the GitHub repository into Vercel.
2. Add `AUTH_SECRET`, `AUTH_GOOGLE_ID`, and `AUTH_GOOGLE_SECRET` in **Project Settings → Environment Variables**.
3. Vercel is detected automatically by Auth.js, so `AUTH_TRUST_HOST` normally does not need to be set there.
4. Deploy the project and copy its HTTPS domain.
5. Add the production values to the Google OAuth client:
   - Authorized JavaScript origin: `https://your-domain.example`
   - Authorized redirect URI: `https://your-domain.example/api/auth/callback/google`
6. Redeploy after environment-variable or OAuth configuration changes.

Run `npm run lint` and `npm run build` before each deployment.
