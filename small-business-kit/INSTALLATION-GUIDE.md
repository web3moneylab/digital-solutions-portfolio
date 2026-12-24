# DigiNexa Small Business Website & Automation Kit
## Buyer installation guide

This guide helps you customize the website and connect your own enquiry workflow. It is written for a buyer installing the kit for one business.

## What you need

- The DigiNexa kit files and access to edit/publish your website.
- Your own Cloudflare account with Workers and D1 available.
- Your own Make account.
- Your own Google account for Sheets and Gmail.
- Your business name, logo, contact details, catalogue, prices and approved images.

You will create separate resources for your business. Do not use DigiNexa's test resources or another customer's accounts, webhook URLs, secrets, database or spreadsheet.

## Step 1 — Choose a business preset and customize the website

The kit includes four starter configurations in the `presets/` folder:
- `restaurant.js`
- `bakery.js`
- `cafe.js`
- `retail-salon.js`

Read `FOUR-BUSINESS-PRESETS.md`. Copy the configuration block from the closest preset into `config.js`, then customize it. You can also edit `config.js` directly.

1. Replace the sample business name, business type, tagline and hero text.
2. Replace the sample WhatsApp number with your own number in international format, digits only. For Nigeria, use the country code `234` and omit the leading zero.
3. Update the business email and location.
4. Replace every sample catalogue item with your own products or services, descriptions and prices.
5. Replace sample image URLs with images you own or are licensed to use.
6. Set the correct currency and locale.
7. Check the About and contact content in the website files.
8. Preview the site on a phone. Confirm that names, prices, images and contact links are correct.

**Important:** The website initially has an empty `secureEndpoint`. This is intentional. Online enquiries will not be connected until you complete the next steps. The WhatsApp fallback remains available.

## Step 2 — Create your Make webhook

Follow the buyer-owned steps in `MAKE-SETUP.md` to create a scenario with a Custom Webhook, Google Sheets Add a Row, and Gmail Send an Email.

Copy the custom webhook URL. Treat it as a secret. You will place it in a Cloudflare Worker secret in the next step, never in `config.js`, HTML, or any public repository file.

## Step 3 — Deploy your Cloudflare Worker and D1 database

Follow `cloudflare-worker/SETUP.md` carefully.

In summary:
1. Create a new Worker in your own Cloudflare account.
2. Deploy the supplied `cloudflare-worker/worker.js` code.
3. Create your own D1 database.
4. Run the SQL in the Cloudflare setup guide to create the `processed_submissions` table.
5. Bind the D1 database to your Worker using the variable name `DB`.
6. Set `ALLOWED_ORIGINS` to your exact published website origin.
7. Add your Make webhook URL as the Worker secret named `MAKE_WEBHOOK_URL`.
8. Save and deploy the Worker.
9. Copy the deployed Worker URL.

Do not put the Make webhook URL or any Cloudflare secret in the website files.

## Step 4 — Connect the website to your Worker

1. Open `config.js`.
2. Set `secureEndpoint` to the Worker URL you just deployed.
3. Save and publish the website.
4. Open the published site and submit a clearly marked test enquiry.

If the site still displays the WhatsApp fallback, check that the endpoint was saved correctly and that the latest website version was published.

## Step 5 — Finish and activate Make

1. Return to your Make scenario.
2. Use a test enquiry to let the webhook capture its fields.
3. Map the fields into your own Google Sheet using `MAKE-SETUP.md`.
4. Configure the Gmail notification to your intended business email.
5. Save the scenario and turn it on.
6. Confirm a new enquiry creates exactly one Sheet row and one notification email.

The Cloudflare Worker uses D1 to block duplicate submission IDs before they reach Make. You do not need a Make Data Store for duplicate protection.

## Step 6 — Final acceptance tests

- [ ] Website displays the correct business name, logo, colours and contact details.
- [ ] Catalogue items, descriptions, prices and images are correct.
- [ ] WhatsApp link opens the correct business chat.
- [ ] A new website enquiry reaches your Make scenario.
- [ ] The enquiry appears once in your Google Sheet.
- [ ] The notification email reaches the intended recipient.
- [ ] Repeating the same submission ID is blocked before reaching Make.
- [ ] A new submission ID is processed normally.
- [ ] The website offers the WhatsApp fallback if online enquiries are not connected or a request fails.
- [ ] Privacy notice, data access and retention arrangements are in place.

## Troubleshooting

See `TROUBLESHOOTING.md` for a symptom-by-symptom checklist. Common checks:
- **WhatsApp fallback appears:** confirm `secureEndpoint` contains your deployed Worker URL and republish the site.
- **403 origin error:** check `ALLOWED_ORIGINS` exactly matches your website origin, including `https://` and the hostname, with no page path or trailing slash.
- **Worker says service is not configured:** confirm the `MAKE_WEBHOOK_URL` secret exists in your Worker settings.
- **Worker reports a forwarding error:** check your Make webhook URL, scenario status and execution history.
- **Duplicate response:** the submission ID has already been reserved in D1. Check your Make history and Sheet before attempting a manual follow-up.
- **Sheet or email missing:** inspect the Make execution to see which module failed. Do not blindly replay an execution if a downstream action may already have succeeded.

## Security, privacy and responsibilities

- Keep the Make webhook URL and Cloudflare secrets private.
- Do not store secrets in public website files or commit them to GitHub.
- CORS and origin checks are useful browser controls but are not authentication. The supplied starter does not include full bot protection or per-IP rate limiting. Add Turnstile and suitable abuse controls before high-volume production use.
- Publish a privacy notice explaining what enquiry data you collect, why you collect it, who can access it and how long it is retained.
- Restrict access to your Sheet and Gmail account. Delete test enquiries when no longer needed.
- Do not collect payment-card details or sensitive personal information through this enquiry form.
- The kit is a website and enquiry starter, not a hosted ordering platform, payment processor, or guaranteed anti-spam service. Payment integration and advanced security hardening are separate work.

## Customer handover

When installing for a client, complete `CUSTOMER-HANDOVER-CHECKLIST.md` and confirm the client approves the content, account ownership, privacy arrangements and test results.

## Getting help

Your installation may require adjustments for your hosting provider, business workflow or local privacy requirements. Keep a copy of your original files before making substantial changes.
