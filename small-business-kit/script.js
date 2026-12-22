// DIGINEXA SMALL BUSINESS KIT — SHARED WEBSITE BEHAVIOUR
(() => {
  const config = window.BUSINESS_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const items = Array.isArray(config.items) ? config.items : [];
  const money = (amount) => new Intl.NumberFormat(config.locale || "en-NG", {
    style: "currency", currency: config.currency || "NGN", maximumFractionDigits: 0
  }).format(Number(amount) || 0);

  const setText = (id, value) => { if ($(id) && value) $(id).textContent = value; };
  setText("brand-name", config.name);
  setText("footer-business", config.name);
  setText("business-type", String(config.type || "SMALL BUSINESS").toUpperCase());
  setText("hero-title", config.heroTitle);
  setText("hero-text", config.heroText);
  setText("form-heading", config.formHeading);
  setText("form-intro", config.formIntro);
  setText("business-location", config.location);
  if (config.name) document.title = config.name + " | Business Website";

  const waNumber = String(config.whatsapp || "").replace(/\D/g, "");
  const waUrl = waNumber ? "https://wa.me/" + waNumber : "#contact";
  ["whatsapp-link", "contact-whatsapp"].forEach(id => {
    if ($(id)) { $(id).href = waUrl; if (!waNumber) $(id).textContent = "Add WhatsApp number in config.js"; }
  });
  if ($("contact-email") && config.email) {
    $("contact-email").href = "mailto:" + config.email;
    $("contact-email").textContent = config.email;
  }

  const grid = $("item-grid");
  const select = $("selected-item");
  if (grid && select) {
    items.forEach((item, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = item.name + " — " + money(item.price);
      select.appendChild(option);

      const card = document.createElement("article");
      card.className = "item-card";
      const image = document.createElement("img");
      image.src = item.image || "";
      image.alt = item.name || "Business offering";
      image.loading = "lazy";
      const body = document.createElement("div");
      body.className = "item-card-body";
      const title = document.createElement("h3");
      title.textContent = item.name || "Item";
      const description = document.createElement("p");
      description.textContent = item.description || "";
      const meta = document.createElement("div");
      meta.className = "item-meta";
      const price = document.createElement("strong");
      price.textContent = money(item.price);
      const category = document.createElement("span");
      category.textContent = item.category || "Available";
      meta.append(price, category);
      body.append(title, description, meta);
      card.append(image, body);
      grid.appendChild(card);
    });
  }

  const form = $("inquiry-form");
  const quantityField = $("quantity");
  const estimate = $("estimate");
  const status = $("form-status");
  const button = $("submit-button");
  const updateEstimate = () => {
    const item = items[Number(select?.value)];
    const quantity = Math.max(0, Number(quantityField?.value) || 0);
    estimate.textContent = item ? "Estimated total: " + money(item.price * quantity) : "Estimated total: —";
  };
  select?.addEventListener("change", updateEstimate);
  quantityField?.addEventListener("input", updateEstimate);
  updateEstimate();

  if (form) form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) return;
    const item = items[Number(data.get("item"))];
    const quantity = Number(data.get("quantity"));
    if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 1000) {
      status.textContent = "Please choose an item and enter a valid quantity.";
      return;
    }
    if (!config.secureEndpoint) {
      status.textContent = "Online enquiries are not connected yet. Please use the WhatsApp contact link.";
      return;
    }

    const storageKey = "diginexa_submission_id";
    let submissionId = sessionStorage.getItem(storageKey);
    if (!submissionId) {
      submissionId = (window.crypto && typeof window.crypto.randomUUID === "function") ? window.crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
      sessionStorage.setItem(storageKey, submissionId);
    }
    const payload = {
      submission_id: submissionId,
      source: (config.name || "Business") + " website",
      business_name: config.name || "",
      business_type: config.type || "",
      customer_name: String(data.get("customer_name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      item: item.name,
      quantity,
      unit_price: Number(item.price) || 0,
      total_estimate: quantity * (Number(item.price) || 0),
      currency: config.currency || "NGN",
      notes: String(data.get("notes") || "").trim(),
      submitted_at: new Date().toISOString()
    };
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "Sending your enquiry…";
    try {
      const response = await fetch(config.secureEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Request failed");
      status.textContent = "Thank you. Your enquiry has been sent.";
      sessionStorage.removeItem(storageKey);
      form.reset();
      updateEstimate();
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      status.textContent = "We couldn't confirm your enquiry. Please contact the business on WhatsApp.";
    } finally {
      button.disabled = false;
      button.textContent = "Send enquiry";
    }
  });
  $("year").textContent = new Date().getFullYear();
})();
