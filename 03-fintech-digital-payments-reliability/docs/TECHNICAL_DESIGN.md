# Technical Design

## Architecture
Browser UI (HTML/CSS/vanilla JavaScript) → Node.js HTTP server → project API handlers → local JSON file persistence.

## Design choices
- No third-party runtime dependencies, to keep local setup straightforward.
- Server-side validation is authoritative; browser validation is convenience only.
- JSON persistence makes the data inspectable and easy to reset.
- Each project is isolated and can be run independently.

## Local limitations
This design is for a single-user local demonstration. JSON file writes are synchronous and are not suitable for concurrent production traffic. There is no authentication, authorization, encryption-at-rest strategy, managed backup, external integration or production monitoring.

## Production evolution
Move persistence to a managed relational database, add authenticated roles, schema migrations, request logging, rate limiting, security headers, integration contracts, observability, automated end-to-end tests and a deployment pipeline.
