# AnumatiDPI â€” Consent workspace

React frontend prototype for LIC Insurance (Host) and Kaveri Hospital (Guest). Exchanges mock consent artefacts, never patient data.

## Run locally

Node.js 20.19+ or 22.12+ recommended.

```sh
npm install
npm run dev
```
Open the URL printed by Vite. `npm test` runs the pure state-transition tests; `npm run build` creates a production bundle.

## Demo flow

1. Host selects an eligible Insurance Claim Receipt and confirms the selection.
2. Submit generates a mock token and makes the artefact available to both roles.
3. Switch to Guest, open the artefact, inspect its token and terms, choose Approved or Rejected, and Save.
4. Switch back to Host to verify shared state. Refresh to verify persistence.
5. Revoke from either role; cancel first to demonstrate confirmation, then confirm. All consent operations become disabled. Role switching remains available for inspecting both perspectives.

To repeat the demo, clear the `anumati-demo-v1` local storage key using browser developer tools and refresh. No reset action is exposed inside the revoked connection.

## Design and architecture

- `src/model.js`: mock resource catalog and pure guarded state transitions.
- `src/main.jsx`: React components, role switching, draft state, native dialogs, shared committed state and local persistence.
- `src/style.css`: responsive dashboard and status styles.
- `tests/model.test.js`: role, eligibility, decision and revocation tests.
- `mobile/`: independent Expo consent review screen (bonus).

Assumptions: one host obligation follows the reference screenshots. Only matching claim receipts are eligible; other reference resources remain visible but disabled. Either party can make the single final decision after submission. A 30-day validity and purpose-limited conditions are illustrative, not specified by the assignment. Revocation is terminal and preserves historical status. The role switch is a simulation, not authentication. Local storage and mock tokens are not security controls; no real access enforcement or data exchange occurs.

## React Native bonus (optional)

The independent Expo SDK 54 consent review screen is included as source. To preview on a laptop, use `cd mobile`, `npm install`, then `npm run web`. Chrome device emulation can show a phone-sized viewport. Native execution and Expo Web have not been verified. The main React application is responsive independently of this bonus.

