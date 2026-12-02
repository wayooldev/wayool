## Purpose

Defines the public marketing site shell after leaving Next: routes, shared chrome, and visual/motion parity for visitors.

## ADDED Requirements

### Requirement: Public routes remain available
The system SHALL serve the same public document paths as before the migration, including home, blog, careers, support, legal pages, product privacy pages, and the offline fallback page.

#### Scenario: Home loads
- **WHEN** a visitor opens `/`
- **THEN** the home page renders with Hero, app showcase, value props, and waitlist sections

#### Scenario: Legal page loads
- **WHEN** a visitor opens `/legal/privacy`
- **THEN** the privacy content page renders inside the site chrome (navbar + footer)

#### Scenario: Offline fallback route exists
- **WHEN** a visitor opens `/~offline`
- **THEN** an offline messaging page is shown and can navigate back to home

### Requirement: Site chrome on marketing pages
The system SHALL wrap marketing document pages with the shared navbar and footer.

#### Scenario: Navbar and footer present
- **WHEN** a visitor views a marketing page under the site layout
- **THEN** the navbar and footer are visible and internal links navigate without full browser reloads where client routing is available

### Requirement: Visual and motion parity
The system SHALL preserve the existing dark precision workshop look (CSS variables, typography roles) and Framer Motion section animations for primary home sections.

#### Scenario: Home motion still runs
- **WHEN** a visitor loads `/` on a motion-capable browser
- **THEN** hero and below-the-fold sections animate using the same motion language as before (fade/stagger/scroll reveals), without a redesign

### Requirement: Waitlist remains client-side success UX
The waitlist form SHALL accept an email and show a success state without requiring a backend submission.

#### Scenario: Submit email
- **WHEN** a visitor submits a non-empty email on the waitlist form
- **THEN** the UI shows the success confirmation state
