# DigiNexa Kit — Make.com automation setup

Each buyer builds this scenario inside their own Make account and connects their own Google Sheets and Gmail accounts. Never reuse DigiNexa's or another customer's connections, webhook or spreadsheet.

## Scenario overview

`Custom Webhook → Google Sheets: Add a Row → Gmail: Send an Email`

The buyer's Cloudflare Worker validates the enquiry and uses the buyer's D1 database to reserve each `submission_id` exactly once before forwarding it to Make. **Do not add a Make Data Store duplicate-check module**; D1 already handles duplicate protection, including concurrent submissions.

## 1. Create a buyer-owned custom webhook

1. Sign in to the buyer's Make account.
2. Create a new scenario.
3. Add **Webhooks → Custom webhook** as the first module.
4. Create a new webhook and give it a clear name, such as `Website enquiries`.
5. Copy the generated webhook URL. Add it to the buyer's Cloudflare Worker as the secret `MAKE_WEBHOOK_URL`. Never put this URL in public website files or share it with other buyers.
6. Keep the scenario ready to receive a test request.

## 2. Capture a sample enquiry

1. Open the buyer's published website after the Cloudflare Worker is configured.
2. Submit a clearly marked test enquiry.
3. In Make, confirm the Custom Webhook module receives the payload and exposes the fields for mapping.

## 3. Add Google Sheets — Add a Row

1. Add **Google Sheets → Add a Row** after the webhook.
2. Connect the buyer's own Google account.
3. Create or select a spreadsheet named for the business, with a tab such as `Enquiries`.
4. Add these columns in this order, then map the matching webhook fields:

| Column | Webhook field |
|---|---|
| Submission ID | `submission_id` |
| Received at | `submitted_at` |
| Business | `business_name` |
| Business type | `business_type` |
| Customer name | `customer_name` |
| Phone | `phone` |
| Email | `email` |
| Item / service | `item` |
| Quantity | `quantity` |
| Unit price | `unit_price` |
| Estimated total | `total_estimate` |
| Currency | `currency` |
| Notes | `notes` |
| Source | `source` |

Format price and total columns as numbers or currency in the sheet. Confirm the correct currency with the business owner.

## 4. Add Gmail — Send an Email

1. Add **Gmail → Send an Email** after Google Sheets.
2. Connect the buyer's own Gmail account.
3. Set the recipient to the business owner's intended notification address.
4. Suggested subject: `New website enquiry — {{business_name}}`.
5. Include customer name, phone, email, requested item/service, quantity, estimated total, notes and submission time.
6. Keep the message factual: an enquiry is not necessarily a confirmed or paid order.

## 5. Save and test

1. Save the scenario.
2. Turn it on when ready to receive live enquiries.
3. Submit a new test enquiry and confirm it creates one Sheet row and one email.
4. Submit the exact same `submission_id` again. The Worker should respond that the enquiry was already received; the duplicate must not reach Make.
5. Submit a new enquiry with a new ID and confirm it creates a new row and email.
6. Review Make execution history if a step fails.

## Important notes

- The Worker must have its own D1 database binding named `DB` and the `processed_submissions` table described in `cloudflare-worker/SETUP.md`.
- D1's unique primary key provides atomic duplicate-ID reservation before forwarding to Make.
- If Make is unavailable, the Worker reports a forwarding failure and the website can offer its WhatsApp fallback. If the network outcome is ambiguous, the Worker retains the ID to avoid an accidental duplicate; check Make execution history before manually retrying.
- Make's Google Sheets and Gmail actions can fail independently. Review failed executions carefully before replaying them.
- The buyer is responsible for privacy notices, lawful collection, access control and retention of customer enquiries.
- Do not collect payment-card details or sensitive personal information through this form.
