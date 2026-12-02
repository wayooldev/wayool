## Purpose

Ensures the marketing site presents a consistent Wayool brand mark in the browser tab and related icon slots, matching the header logo visitors already see.

## ADDED Requirements

### Requirement: Browser tab icon matches header logo mark
The site SHALL expose favicon and shortcut icon assets that depict the same Wayool ribbon logo mark used in the site header brand lockup.

#### Scenario: Tab shows Wayool mark
- **WHEN** a visitor opens the marketing site in a desktop browser
- **THEN** the browser tab (or shortcut) icon shows the Wayool ribbon logo mark, not a generic or blank placeholder

### Requirement: Favicon shortcut file is a valid icon resource
The published shortcut favicon file SHALL be a valid ICO (or browser-accepted icon) resource derived from the header logo mark, not a PNG merely renamed with a `.ico` extension.

#### Scenario: Shortcut favicon is not a mislabeled PNG
- **WHEN** the published `favicon.ico` (or configured shortcut icon) is inspected by file type
- **THEN** it is recognized as an ICO (or equivalent icon container), not as a PNG with an incorrect extension
