# MortaLeague analytics and privacy

MortaLeague does not load PostHog until a visitor explicitly accepts the analytics choice shown on the site.

## What is collected after opt-in

- Anonymous page views.
- Core browser Web Vitals / performance measurements.

## What is not collected by this integration

- Click and form autocapture.
- Form values or clipboard contents.
- Session recordings, mouse movement, or scroll recordings.
- Surveys.
- Authenticated identity or email addresses.

The browser SDK is configured with `autocapture: false`, `disable_session_recording: true`, and `disable_surveys: true`. URL query strings and fragments are stripped from the captured URL properties before sending. The project uses the EU PostHog ingestion host.

## Visitor controls

The initial choice is stored in the visitor's browser. Accept enables analytics; reject keeps the SDK unloaded. The footer's **Analitik tercihi** link reopens the choice. Rejecting after acceptance opts the SDK out.

## Deployment configuration

The Vercel project uses these environment variables:

- `MORTALLEAGUE_POSTHOG_TOKEN` — encrypted PostHog public project token.
- `MORTALLEAGUE_POSTHOG_HOST` — PostHog EU ingestion host.

The static site retrieves the public browser configuration from `/api/posthog-config` only after consent. The API response is not cached. No token or host is embedded in the static HTML or JavaScript source.
