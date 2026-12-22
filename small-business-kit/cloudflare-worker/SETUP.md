# DigiNexa Kit — Cloudflare Worker setup

This is a starter integration for a buyer's own website and their own Make account. Do not connect a buyer to DigiNexa's Savanna Bites Worker, Make scenario, webhook, Google Sheet or Gmail account.

## Files

- `worker.js` — validates the website enquiry and forwards approved fields to the buyer's Make webhook.
- `config.js` in the website folder — the buyer adds their deployed Worker URL to `secureEndpoint`.

## Before deployment

The buyer needs:
1. A Cloudflare account.
2. A Make account and a custom webhook created in their own scenario.
3. The exact public website origin (for example `https://example.com`). If using GitHub Pages, use the exact project-site origin shown in the browser address bar.

## Deploy in Cloudflare

1. Sign in to the buyer's Cloudflare account.
2. Open **Workers & Pages** and create a new Worker.
3. Give it a unique name, such as `business-enquiry-api`.
4. Open the Worker editor and replace the starter code with the complete contents of `worker.js`.
5. Save and deploy.
6. In the Worker settings, add a plain-text variable named `ALLOWED_ORIGINS`. Set its value to the exact website origin, without a trailing slash. Multiple origins may be separated by commas.
7. Add a Worker secret named `MAKE_WEBHOOK_URL` and paste the buyer's own Make custom webhook URL into the secret value. Do not add this URL to GitHub or the website's `config.js`.
8. Save the settings and redeploy if Cloudflare prompts you to do so.
9. Copy the deployed Worker URL.

## Connect the website

1. Open the website's `config.js`.
2. Set `secureEndpoint` to the buyer's deployed Worker URL, for example:
   `secureEndpoint: "https://business-enquiry-api.example.workers.dev"`
3. Save and publish the website.
4. Open the published website and submit a test enquiry.

## Required Make scenario behaviour

The Make scenario must:
1. Receive the JSON custom webhook.
2. Check `submission_id` against a buyer-owned Data Store before any downstream actions.
3. If the ID already exists, stop the route and do not create a second row or send another email.
4. If it is new, save the ID, then add the enquiry to the buyer's Google Sheet and send the buyer's notification.
5. Return a successful webhook response only after the scenario has accepted the enquiry.

Use a separate Data Store and Google Sheet for each business installation. Do not share customer data between buyers.

## Test checklist

- A request from the configured website origin succeeds.
- A request from an unapproved origin is rejected.
- A GET request is rejected.
- Invalid JSON and invalid fields are rejected.
- A valid enquiry reaches the buyer's Make scenario.
- Repeating the same `submission_id` does not create another row or email (this duplicate check is performed by the Make scenario).
- If Make is unavailable, the website displays its WhatsApp fallback.

## Security notes and limitations

- The Make webhook URL is stored as a Cloudflare Worker secret, not exposed in the public site.
- The Worker uses an exact origin allowlist, checks the HTTP method and content type, limits request size, validates expected fields, and forwards only approved fields.
- CORS is a browser control, not authentication. It does not stop a script or command-line client from calling a public Worker directly.
- This starter does not include a per-IP rate limit or Turnstile bot challenge. Add Cloudflare Turnstile with server-side Siteverify and an appropriate abuse-control/rate-limit layer before high-volume or high-risk production use.
- The Worker does not independently guarantee idempotency. Duplicate protection depends on the Make Data Store check described above.
- Do not collect payment-card details or sensitive personal information through this form.
- Add a clear privacy notice and set a data-retention period for enquiries.

## Troubleshooting

- **403 Origin not allowed:** check that `ALLOWED_ORIGINS` exactly matches the website origin (scheme and hostname; no page path and no trailing slash).
- **503 Service is not configured:** confirm the `MAKE_WEBHOOK_URL` secret exists.
- **502 Enquiry could not be forwarded:** check the buyer's Make webhook and scenario status.
- **WhatsApp fallback appears:** confirm `secureEndpoint` is set to the deployed Worker URL and the site has been republished.

This is a reusable starter, not a managed hosting or guaranteed anti-spam service. Each buyer is responsible for their own Cloudflare, Make and Google accounts and ongoing operation.
