# Four ready-to-customize business presets

The kit includes four starter configurations:

1. **Restaurant** — `presets/restaurant.js`
2. **Bakery and cakes** — `presets/bakery.js`
3. **Cafe and coffee shop** — `presets/cafe.js`
4. **Retail, salon and personal services** — `presets/retail-salon.js`

## How to use a preset

1. Open the preset that most closely matches your business.
2. Copy the full `window.BUSINESS_CONFIG = { ... };` block.
3. Open the main `config.js` file.
4. Replace its existing configuration with the copied preset.
5. Change the business name, phone number, email, location, descriptions, catalogue, prices, currency and images.
6. Keep `secureEndpoint: ""` until you deploy your own Cloudflare Worker and complete the installation guide.
7. Preview the site on a phone and test every contact link before publishing.

These are starter examples, not complete business catalogues. Prices, products, images, availability, service descriptions and contact details are illustrative. Confirm that you have permission to use every image before launch. Never put a Make webhook URL, API key or Cloudflare secret in a preset or public website file.

A preset is a starting point. You can rename categories and items, add or remove catalogue entries, and adapt the wording to your business.
