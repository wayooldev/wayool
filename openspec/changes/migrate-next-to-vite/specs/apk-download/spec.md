## Purpose

Defines the Luz Parroquial APK download endpoint that streams a private Blob object without embedding secrets in the static Vite client.

## ADDED Requirements

### Requirement: Download endpoint path
The system SHALL expose `GET /api/downloads/luz-parroquial` for downloading the Luz Parroquial Android package.

#### Scenario: Successful download
- **WHEN** a client requests `GET /api/downloads/luz-parroquial` and the private Blob object exists
- **THEN** the response streams the APK with an Android package content type and a content-disposition filename of `luz-parroquial.apk`

### Requirement: Missing object returns not found
When the private Blob object is missing or unreadable, the endpoint MUST respond with HTTP 404.

#### Scenario: Missing APK
- **WHEN** a client requests the download endpoint and the Blob lookup fails or returns a non-success status
- **THEN** the response status is 404

### Requirement: Secrets stay server-side
Blob credentials and other download secrets MUST NOT be shipped in the Vite client bundle.

#### Scenario: Client bundle has no Blob token
- **WHEN** the static client assets are built
- **THEN** they do not contain the Blob access token or other server-only download credentials
