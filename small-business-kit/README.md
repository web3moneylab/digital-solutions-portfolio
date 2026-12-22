# DigiNexa Small Business Website & Automation Kit

A reusable, mobile-friendly website starter for restaurants, bakeries, cafés, retail shops, salons and other small businesses.

## What's in this folder

- `index.html` — website structure and content sections.
- `style.css` — responsive visual design.
- `config.js` — business name, category, contact details, currency and catalogue items.
- `script.js` — renders the catalogue, calculates estimates and submits enquiries to a configured secure endpoint.

## Quick customization

1. Open `config.js`.
2. Replace the sample business name, type, tagline and hero text.
3. Set the WhatsApp number in international format using digits only (for example, Nigeria: `2348012345678`).
4. Update the email and location.
5. Edit the `items` array. Each item has `name`, `description`, `price`, `category` and `image`.
6. Replace the sample images with images the business has permission to use.
7. Set the correct currency and locale.
8. Test the website on a phone before publishing.

## Enquiry automation

See [`cloudflare-worker/SETUP.md`](cloudflare-worker/SETUP.md) for the buyer-owned Cloudflare Worker template and deployment instructions. The Worker source is in [`cloudflare-worker/worker.js`](cloudflare-worker/worker.js). Follow [`MAKE-SETUP.md`](MAKE-SETUP.md) to configure the buyer's own Make scenario, Data Store, Google Sheet and Gmail notification.

The website intentionally ships with `secureEndpoint: ""`. Do not paste a Make webhook URL or secret key into public website files.

To enable automated enquiries, deploy a buyer-specific Cloudflare Worker that:
- accepts requests only from the buyer's published website origin;
- validates and limits incoming fields;
- keeps the Make webhook URL in a Worker secret;
- forwards the validated enquiry to the buyer's Make custom webhook;
- returns appropriate CORS and HTTP responses.

The buyer then creates their own Make scenario and connects their own Google Sheets and email accounts. Never reuse DigiNexa's production webhook, Worker secret, datastore or connected accounts for a customer's installation.

## Important launch checklist

- Replace all sample text, contact details, products, prices and images.
- Verify the business owns or has permission to use all supplied images and logos.
- Configure the buyer's own Worker endpoint and Make scenario before promising online submissions.
- Test a real enquiry, a failed request, a repeated submission and the WhatsApp fallback.
- Confirm the correct currency, final prices, delivery terms and privacy notice with the business owner.

This is a website starter, not a hosted ordering platform or payment gateway. Payment integration is a separate optional setup.
