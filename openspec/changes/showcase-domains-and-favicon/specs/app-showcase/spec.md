## ADDED Requirements

### Requirement: FinSos visit link uses branded Wayool subdomain
When the FinSos showcase card is live with a visit link, activating it SHALL navigate to `https://finsos.wayool.com`.

#### Scenario: Open FinSos
- **WHEN** a visitor activates the FinSos visit control
- **THEN** they are taken to `https://finsos.wayool.com`

### Requirement: Health Erino visit link uses branded Wayool subdomain
When the Health Erino showcase card is live with a visit link, activating it SHALL navigate to `https://healtherino.wayool.com`.

#### Scenario: Open Health Erino
- **WHEN** a visitor activates the Health Erino visit control
- **THEN** they are taken to `https://healtherino.wayool.com`

### Requirement: Watchily visit link uses branded Wayool subdomain
When the Watchily showcase card is live with a visit link, activating it SHALL navigate to `https://watchily.wayool.com`.

#### Scenario: Open Watchily
- **WHEN** a visitor activates the Watchily visit control
- **THEN** they are taken to `https://watchily.wayool.com`

### Requirement: Showcase does not list ArbPulse
The homepage app showcase SHALL NOT display an ArbPulse product card.

#### Scenario: ArbPulse absent from grid
- **WHEN** a visitor views the homepage showcase section
- **THEN** no card named ArbPulse is shown among the studio product cards
