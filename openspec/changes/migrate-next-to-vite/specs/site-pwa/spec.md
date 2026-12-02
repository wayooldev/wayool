## Purpose

Defines installable PWA behavior for the marketing site, including precaching and offline document fallback after the Next/Serwist stack is removed.

## ADDED Requirements

### Requirement: Service worker registration in production
In production builds, the system SHALL register a service worker that precaches the app shell and critical static assets.

#### Scenario: Production visit registers worker
- **WHEN** a visitor loads the site from a production deployment
- **THEN** a service worker becomes active for the origin

### Requirement: Offline document fallback
When a document navigation fails while offline, the system SHALL serve the offline fallback page instead of a browser network error page.

#### Scenario: Offline navigation
- **WHEN** a returning visitor with an active service worker navigates to a document URL while offline
- **THEN** the offline fallback experience is shown

### Requirement: Development does not require service worker
Local development MUST remain usable without depending on an enabled service worker.

#### Scenario: Dev server without SW dependency
- **WHEN** a developer runs the local Vite dev server
- **THEN** pages load and navigate correctly without requiring a production service worker
