# DigiNexa Kit troubleshooting guide

Use this guide before changing settings. Make one change at a time and retest.

## Website and configuration

**The page looks unchanged after editing**
- Confirm you edited the correct `config.js` file.
- Save and publish the latest website files.
- Refresh the page. If needed, open it in a private browser tab to bypass cached files.

**Business name, prices or catalogue are wrong**
- Check the selected preset was copied into the main `config.js`.
- Confirm each item has a name, description, numeric price, category and image URL.
- Check currency and locale settings. Prices are sample values until you replace them.

**Images do not load**
- Confirm each image URL is a complete HTTPS URL.
- Check the image host allows public embedding.
- Use images the business owns or is licensed to use.

**WhatsApp link is incorrect**
- Use the international country code and digits only.
- For Nigeria, start with 234 and omit the leading zero.
- Confirm the number is registered on WhatsApp.

## Worker and browser requests

**The website says online enquiries are not connected**
- This appears when `secureEndpoint` is blank by design.
- Complete the Worker setup, enter your own Worker URL in `config.js`, and republish.

**Browser reports a 403 / origin is not allowed**
- Check the Worker variable `ALLOWED_ORIGINS`.
- It must match the website origin exactly, such as `https://example.com`.
- Do not include a page path, query string or trailing slash.
- If the site uses both a custom domain and a hosting-provider domain, include only the origins you intentionally allow, separated as instructed in the Worker setup guide.

**Worker reports that the service is not configured**
- Check the secret named `MAKE_WEBHOOK_URL` exists on the correct Worker.
- Confirm the D1 binding is named exactly `DB`.
- Confirm the Worker is deployed after configuration changes.

**Worker returns a database or duplicate-protection error**
- Confirm the D1 database is bound to the correct Worker.
- Confirm the `processed_submissions` table exists with `submission_id` as its primary key.
- Do not delete existing records just to make a test pass. A repeated ID is expected to be rejected.

**Worker reports a forwarding error**
- Check the Make webhook URL stored in the Worker secret.
- Check the Make scenario is active and inspect its execution history.
- If the response is ambiguous, inspect Make and the Sheet before manually resubmitting. The Worker may retain the ID to avoid forwarding a duplicate.

## Make, Google Sheets and Gmail

**The webhook receives no data**
- Open the Make scenario and confirm the correct Custom Webhook is selected.
- Run the webhook listener if Make requires it to capture the first sample.
- Submit a fresh test enquiry from the published website.
- Confirm the Worker secret points to this same webhook.

**The Google Sheet row is missing**
- Inspect the Make execution and identify whether the Google Sheets module failed.
- Confirm the correct spreadsheet and worksheet are selected.
- Check that the mapped columns match the sheet headers and that the connected Google account can edit the sheet.

**The email notification is missing**
- Inspect the Gmail module result in the Make execution.
- Confirm the recipient address and Gmail connection.
- Check spam, filters and the sending account's limits.

**Make says the scenario is inactive**
- Turn on the buyer's own scenario after all modules are configured.
- Confirm the scenario is in the correct Make team and uses the intended connections.

## Duplicate submissions and retries

A duplicate response means that the same `submission_id` has already been reserved in D1. This is a safety feature. First inspect the Make execution history, Google Sheet and notification inbox. Do not delete the D1 record or replay the request blindly.

If a new enquiry needs to be submitted, submit it as a new customer action so the website creates a fresh submission ID. If the customer is unsure whether the first request arrived, check the business records before asking them to submit again.

## When to escalate

If the problem remains, record:
- Approximate time of the test and the website page used.
- HTTP status and non-secret error message.
- Whether the Worker received the request.
- Whether Make created an execution.
- Which downstream module failed.

Never send passwords, API keys, Make webhook URLs, Cloudflare secret values, customer personal data or full request payloads in a support ticket. Share only redacted diagnostics.
