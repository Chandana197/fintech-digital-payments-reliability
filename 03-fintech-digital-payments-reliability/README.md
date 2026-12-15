# FinTech — Digital Payments Reliability

    **Product concept:** Prevent duplicate payment attempts when a transaction outcome is pending or unknown.

    ## Run locally
    Requirements: Node.js 20+ and VS Code.

    ```bash
    npm start
    ```
    Open `http://localhost:3003`. Stop with `Ctrl+C`.

    ```bash
    npm test
    ```

    No package installation is required; only Node.js built-in modules are used.

    ## Features
    - View a sample transaction ledger
- Initiate mock payments with unique idempotency keys
- Check transaction status
- Simulate pending, success, confirmed failure and unknown outcomes
- Allow retry only after confirmed failure
- Persist every status transition and audit event

    ## Product problem and hypothesis
    **Problem:** A payment timeout does not prove that a transaction failed. If a user retries too early, they may create duplicate payment attempts or lose confidence in the experience.

    **Hypothesis:** If the interface clearly distinguishes pending, successful, confirmed-failed and unknown states—and blocks unsafe retries—users may make fewer duplicate attempts and understand what to do next.

    ## Success metrics
    - Duplicate attempt rate = duplicate attempts / all payment attempts
- Status resolution time = time from initiated to terminal state
- Unknown-state recovery rate = unknown transactions resolved / unknown transactions
- Payment success rate = successful transactions / valid initiated transactions

    ## API endpoints
    - `GET /api/transactions`
- `GET /api/transactions/:id`
- `POST /api/payments`
- `POST /api/transactions/:id/check`
- `POST /api/transactions/:id/simulate`
- `POST /api/transactions/:id/retry`

    ## Project structure
    - `server.js` — HTTP server and static-file delivery
    - `src/routes.js` — API validation and business logic
    - `src/db.js` — local JSON persistence
    - `public/` — editable frontend HTML, CSS and JavaScript
    - `data/db.json` — sample data and local persistence
    - `tests/` — automated API smoke and validation tests

    ## Product and technical decisions
    - Keep the first version small and usable without external services.
    - Validate inputs on the server; frontend validation is for convenience only.
    - Persist changes locally in JSON to make the prototype easy to run and inspect.
    - Treat all included records as fictional demonstration data.

    ## Limitations and next steps
    This is a local portfolio prototype, not a production service. It has no authentication, payment gateway, courier integration, cloud database, production security review or multi-user concurrency guarantees. A production version would require authentication, a managed database, observability, privacy/security review, integration contracts and deployment automation.
