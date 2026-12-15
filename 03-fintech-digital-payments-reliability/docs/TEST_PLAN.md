# Test Plan

## Automated checks
Run `npm test` to execute the Node.js API tests. Tests cover the local HTTP server and core API workflows. The test suite restores the sample JSON database after test execution.

## Manual acceptance checks
1. Open the app in a browser and confirm the API connection indicator.
2. Complete the main user journey using sample data.
3. Submit invalid input and confirm a helpful error appears.
4. Refresh the browser and confirm saved data is still available.
5. Inspect `data/db.json` to understand the local persisted state.

## Reporting
Record environment, steps, expected result, actual result, status and evidence in the shared QA Test Cases spreadsheet. A passing smoke test is not a substitute for full browser, accessibility, security or production testing.
