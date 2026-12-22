# DigiNexa Kit — Make.com automation setup

Each buyer must build this scenario inside their own Make account and connect their own Google Sheets and Gmail accounts. Never reuse DigiNexa's or another customer's connections, Data Store, webhook or spreadsheet.

## Scenario overview

`Custom Webhook → Check Data Store → Duplicate? → Stop OR Save ID → Google Sheets row → Gmail notification`

The Cloudflare Worker forwards only validated enquiry fields. Make is responsible for duplicate suppression and business notifications.

## 1. Create a buyer-owned Data Store

Create a Data Store named for the business, for example `business_enquiries_dedupe`.

Use the website's `submission_id` as the record key. Store at least:
- `submission_id`
- `received_at`
- `customer_name`

Do not store more customer information than the business needs for duplicate detection.

## 2. Create the scenario

1. Create a new scenario.
2. Add **Webhooks → Custom webhook** as the trigger.
3. Create a new webhook and copy its URL. This URL belongs in the buyer's Cloudflare Worker secret named `MAKE_WEBHOOK_URL`, never in public website code.
4. Send a test enquiry from the buyer's published website so Make learns the payload fields.
5. Add the Data Store existence-check module. Check for a record whose key is the incoming `submission_id`.
6. Add a router with two mutually exclusive routes:
   - **Duplicate route:** the Data Store says the key already exists. End this route without adding a Sheet row or sending email.
   - **New enquiry route:** the key does not exist. Continue below.
7. On the new-enquiry route, add the Data Store record using `submission_id` as its key before downstream notifications.
8. Add **Google Sheets → Add a Row** and map the fields listed below.
9. Add **Gmail → Send an Email** to notify the business owner. Use the buyer's own Gmail connection and recipient address.
10. Save the scenario and test both a new enquiry and a repeat of the same submission.

If the scenario offers a sequential-processing setting, enable it to reduce the chance of two simultaneous deliveries passing the existence check before either record is saved. The Data Store check is still the scenario's duplicate guard; do not describe it as a mathematically atomic lock.

## 3. Suggested Google Sheet columns

Create a sheet named `Enquiries` with these columns:

| Column | Webhook field |
|---|---|
| Received at | `submitted_at` |
| Submission ID | `submission_id` |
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

Format the estimated total and unit price as numbers/currency in the sheet. Confirm the currency with the business owner.

## 4. Suggested owner notification

Subject: `New website enquiry — {{business_name}}`

Include customer name, phone, email, requested item/service, quantity, estimated total, notes and submission time. Keep the message factual; do not imply that an enquiry is a paid order.

## 5. Testing

Use a clearly marked test enquiry and check:

- A new submission creates exactly one Data Store record.
- The same `submission_id` sent again follows the duplicate route.
- A duplicate does not create another Sheet row or send another owner email.
- A new `submission_id` creates a new row and notification.
- If Make is unavailable, the website displays the WhatsApp fallback.
- The Worker returns success only when the Make webhook accepts the request.

Delete test customer data after testing, according to the business's retention policy.

## Important notes

- The website's browser session reuses the same submission ID if a visitor retries after an uncertain network result. A successful response clears it.
- This prevents ordinary retries from creating multiple records when the Make duplicate check is configured correctly.
- Make webhook delivery and external email/Sheets actions can fail independently. Review failed executions and retry carefully; do not blindly replay a run after downstream actions may already have happened.
- The buyer is responsible for privacy notices, lawful collection, access control and retention of customer enquiries.
