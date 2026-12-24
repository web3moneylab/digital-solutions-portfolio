# DigiNexa Small Business Website & Automation Kit

A reusable, mobile-friendly website starter for restaurants, bakeries, cafés, retail shops, salons and other small businesses.

## What's included

- `index.html` — website structure and content sections.
- `style.css` — responsive visual design.
- `config.js` — business name, category, contact details, currency and catalogue items.
- `script.js` — renders the catalogue, calculates estimates and submits enquiries to a configured secure endpoint.
- `presets/` — four ready-to-customize business configurations.
- `FOUR-BUSINESS-PRESETS.md` — how to choose and apply a preset.
- `cloudflare-worker/` — buyer-deployed secure enquiry API template and setup guide.
- `MAKE-SETUP.md` — buyer-owned Make scenario instructions.
- `INSTALLATION-GUIDE.md` — end-to-end setup checklist for buyers.
- `CUSTOMER-HANDOVER-CHECKLIST.md` — client setup, approval and handover checklist.
- `PRODUCT-COMPARISON.md` — summary of the website and automation capabilities.
- `PRODUCT-OVERVIEW.md` — buyer-facing explanation of features, requirements and limitations.

## Quick customization

1. Choose a suitable file in `presets/` and follow `FOUR-BUSINESS-PRESETS.md`, or edit `config.js` directly.
2. Replace the sample business name, type, tagline and hero text.
3. Set the WhatsApp number in international format using digits only (for example, Nigeria: `2348012345678`).
4. Update the email and location.
5. Edit the `items` array. Each item has `name`, `description`, `price`, `category` and `image`.
6. Replace the sample images with images the business has permission to use.
7. Set the correct currency and locale.
8. Test the website on a phone before publishing.

## Enquiry automation

Read `INSTALLATION-GUIDE.md` first. It links to the buyer-owned Cloudflare Worker instructions in `cloudflare-worker/SETUP.md` and Make setup in `MAKE-SETUP.md`.

The website intentionally ships with `secureEndpoint: ""`. Do not paste a Make webhook URL or secret key into public website files.

Each buyer deploys their own Cloudflare Worker, creates their own D1 database, Make webhook and scenario, and connects their own Google Sheet and Gmail account. The Worker uses D1 for atomic duplicate-submission protection; **a Make Data Store is not required**.

Never reuse DigiNexa's test or production integrations, Savanna Bites resources, Worker secrets, webhook URLs, D1 databases or connected accounts for a customer's installation.

## Important launch checklist

- Replace all sample text, contact details, products, prices and images.
- Verify the business owns or has permission to use all supplied images.
- Configure the buyer's own Worker endpoint and Make scenario before promising online submissions.
- Test a real enquiry, a failed request, a repeated submission and the WhatsApp fallback.
- Confirm the correct currency, final prices, delivery terms and privacy notice with the business owner.

This is a website starter, not a hosted ordering platform or full e-commerce system. Payment integration is a separate optional setup.
