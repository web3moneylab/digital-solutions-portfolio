# DigiNexa Kit — Cloudflare Worker setup

This is a starter integration for a buyer's own website and their own Make account. Do not connect a buyer to DigiNexa's Savanna Bites Worker, Make scenario, webhook, Google Sheet or Gmail account.

## Files

- `worker.js` — validates the website enquiry and forwards approved fields to the buyer's Make webhook.
- `config.js` in the website folder — the buyer adds their deployed Worker URL to `secureEndpoint`.

## Before deployment

The buyer needs:
1. A Cloudflare account with Workers and D1 available.
2. A Make account and a custom webhook created in their own scenario.
3. The exact public website origin (for example `https://example.com`). If using GitHub Pages, use the exact project-site origin shown in the browser address bar.
4. A D1 database for submission IDs. The Worker uses this database to prevent the same ID from being forwarded twice.

## Deploy in Cloudflare

1. Sign in to the buyer's Cloudflare account.
2. Open **Workers & Pages** and create a new Worker.
3. Give it a unique name, such as `business-enquiry-api`.
4. Open the Worker editor and replace the starter code with the complete contents of `worker.js`.
5. Save and deploy.
6. In **Storage & Databases → D1 SQL Database**, create a database named for the business.
7. Open the database's console and run this SQL once:

   ```sql
   CREATE TABLE IF NOT EXISTS processed_submissions (
     submission_id TEXT PRIMARY KEY,
     created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   ```

8. Open the Worker **Settings → Bindings** and add a **D1 database** binding:
   - Variable name: `DB`
   - Database: select the database created in step 6.
9. Add a plain-text variable named `ALLOWED_ORIGINS`. Set its value to the exact website origin, without a trailing slash. Multiple origins may be separated by commas.
10. Add a Worker secret named `MAKE_WEBHOOK_URL` and paste the buyer's own Make custom webhook URL into the secret value. Do not add this URL to GitHub or the website's `config.js`.
11. Save the settings and deploy the updated Worker code.
12. Copy the deployed Worker URL.

## Connect the website

1. Open the website's `config.js`.
2. Set `secureEndpoint` to the buyer's deployed Worker URL, for example:
   `secureEndpoint: "https://business-enquiry-api.example.workers.dev"`
3. Save and publish the website.
4. Open the published website and submit a test enquiry.

## Required Make scenario behaviour

The Make scenario must:
1. Receive the JSON custom webhook.
2. Add the enquiry to the buyer's Google Sheet and send the buyer's notification.

The Worker atomically reserves each `submission_id` in the buyer's D1 database before forwarding it. A repeated ID is acknowledged as already received and is not forwarded to Make again. Each business installation must use its own D1 database, Make webhook, Google Sheet and Gmail connection. Do not share customer data between buyers.

## Test checklist

- A request from the configured website origin succeeds.
- A request from an unapproved origin is rejected.
- A GET request is rejected.
- Invalid JSON and invalid fields are rejected.
- A valid enquiry reaches the buyer's Make scenario.
- Repeating the same `submission_id` returns an already-received response and does not create another row or email (this duplicate check is enforced by the Worker's D1 binding).
- If Make is unavailable, the website displays its WhatsApp fallback.

## Security notes and limitations

- The Make webhook URL is stored as a Cloudflare Worker secret, not exposed in the public site.
- The Worker uses an exact origin allowlist, checks the HTTP method and content type, limits request size, validates expected fields, and forwards only approved fields.
- CORS is a browser control, not authentication. It does not stop a script or command-line client from calling a public Worker directly.
- This starter does not include a per-IP rate limit or Turnstile bot challenge. Add Cloudflare Turnstile with server-side Siteverify and an appropriate abuse-control/rate-limit layer before high-volume or high-risk production use.
- D1's unique primary key provides atomic duplicate-ID reservation, including concurrent requests. If the Worker cannot confirm whether Make accepted a request because the network failed, it keeps the ID reserved to avoid accidentally forwarding a duplicate; the business should check its Make history before manually retrying that enquiry.
- Set a retention period for `processed_submissions` records. Do not delete recent IDs while their corresponding enquiries may be retried.
- Do not collect payment-card details or sensitive personal information through this form.
- Add a clear privacy notice and set a data-retention period for enquiries.

## Troubleshooting

- **403 Origin not allowed:** check that `ALLOWED_ORIGINS` exactly matches the website origin (scheme and hostname; no page path and no trailing slash).
- **503 Service is not configured:** confirm the `MAKE_WEBHOOK_URL` secret exists.
- **502 Enquiry could not be forwarded:** check the buyer's Make webhook and scenario status.
- **WhatsApp fallback appears:** confirm `secureEndpoint` is set to the deployed Worker URL and the site has been republished.

This is a reusable starter, not a managed hosting or guaranteed anti-spam service. Each buyer is responsible for their own Cloudflare, Make and Google accounts and ongoing operation.
