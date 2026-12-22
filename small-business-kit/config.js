// DIGINEXA SMALL BUSINESS KIT — CUSTOMER CONFIGURATION
// Edit this file to brand the website for a business.
// Keep private API keys and Make webhook URLs out of this file.

window.BUSINESS_CONFIG = {
  name: "Your Business Name",
  type: "Small business",
  tagline: "Quality products. Friendly service.",
  heroTitle: "Discover something you'll love.",
  heroText: "Tell customers what makes your business special. Replace this text with a short, welcoming introduction.",
  currency: "NGN",
  locale: "en-NG",
  whatsapp: "2348000000000", // International format, digits only; replace before launch.
  email: "hello@example.com",
  location: "Your business location",
  primaryAction: "Send an enquiry",
  formHeading: "Make an enquiry or place an order",
  formIntro: "Choose an item, tell us what you need and we'll get back to you.",
  // Add, remove or edit items. Use numeric prices without currency symbols.
  items: [
    { name: "Signature item", description: "Add a short description of this product or service.", price: 5000, category: "Popular", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900" },
    { name: "Customer favourite", description: "Describe the value customers can expect.", price: 7500, category: "Featured", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900" },
    { name: "Special offer", description: "Use this space to highlight another item.", price: 3500, category: "Special", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900" }
  ],
  // Leave blank until a buyer configures their own secure Cloudflare Worker endpoint.
  secureEndpoint: ""
};
