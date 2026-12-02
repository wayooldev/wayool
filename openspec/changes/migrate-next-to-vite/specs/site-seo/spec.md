## Purpose

Defines crawlable SEO surfaces for the Vite-hosted marketing site: metadata, structured data, sitemap, robots, and indexing controls.

## ADDED Requirements

### Requirement: Document metadata per public page
Each public marketing document page SHALL expose an appropriate title and description for browsers and crawlers, including Open Graph and Twitter card fields consistent with the previous site intent.

#### Scenario: Home metadata
- **WHEN** a crawler or browser loads `/`
- **THEN** the document title and description identify Wayool as a web & mobile product studio and include social preview image metadata

#### Scenario: Nested page metadata
- **WHEN** a crawler or browser loads a nested public page such as `/legal/terms`
- **THEN** the document title reflects that page and includes the Wayool brand

### Requirement: Canonical site URL and indexing gate
The system SHALL use a configured canonical site URL and MUST honor an indexing allow/deny gate equivalent to the previous `allowSearchIndexing` behavior.

#### Scenario: Indexing disabled
- **WHEN** search indexing is not allowed by configuration
- **THEN** robots metadata instructs crawlers not to index or follow

### Requirement: JSON-LD organization signals
The home document SHALL include Organization and WebSite JSON-LD structured data.

#### Scenario: Structured data present
- **WHEN** a visitor or crawler loads `/`
- **THEN** JSON-LD scripts for Organization and WebSite are present in the document

### Requirement: Sitemap and robots files
The system SHALL publish `sitemap.xml` and `robots.txt` that list the stable public marketing paths and point robots at the sitemap.

#### Scenario: Sitemap lists public paths
- **WHEN** a client requests `/sitemap.xml`
- **THEN** the response includes the public marketing paths (home, blog, careers, support, and core legal pages)

#### Scenario: Robots references sitemap
- **WHEN** a client requests `/robots.txt`
- **THEN** the response references the sitemap URL for the configured site

### Requirement: Web app manifest and icons
The system SHALL serve a web app manifest and icon set suitable for install/PWA and browser tabs.

#### Scenario: Manifest available
- **WHEN** a client requests the web app manifest
- **THEN** it includes name, theme/background colors, start URL, display mode, and icon entries
