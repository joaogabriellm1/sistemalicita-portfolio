# Accessible React Dialog Primitive

This portfolio sample isolates a small interface pattern from a production procurement-search product: reusable dialogs with keyboard support and predictable focus handling. It is rewritten to remove product branding, business rules, customer information, infrastructure details, and production configuration.

## What it demonstrates

- Closes only the topmost open dialog when Escape is pressed.
- Moves focus into a dialog when it opens and returns focus when it closes.
- Keeps Tab navigation within the open dialog.
- Uses semantic dialog markup and an accessible title.
- Includes focused tests for layer ordering and keyboard-boundary behavior.

## Structure

- `src/Modal.jsx`: small React dialog component.
- `src/modal-utils.js`: reusable layer-stack and focus-cycle helpers.
- `test/modal-utils.test.js`: Node built-in tests with no product data.

## Run tests

`node --test`

The sample is standalone and is not the production application. No production credentials, user records, procurement records, API routes, deployment settings, or original Git history are included.
