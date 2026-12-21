// SAVANNA BITES - WEBSITE FUNCTIONALITY

// Public website endpoint for the Cloudflare Worker.
// The Make webhook URL should remain stored privately as a Worker secret.
const MAKE_WEBHOOK_URL = "https://savanna-bites-secure-api.cryptomoneywebid.workers.dev/";

console.log("Savanna Bites website loaded successfully.");

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// CHECK NAVIGATION
const navigation = document.querySelector(".navigation");
if (navigation) {
    console.log("Restaurant navigation is ready.");
}

// CHECK MENU
const menuCards = document.querySelectorAll(".menu-card");
console.log("Restaurant menu items:", menuCards.length);

// RETAIL INQUIRY FORM
const inquiryForm = document.getElementById("retail-inquiry-form");
const productField = document.getElementById("product");
const quantityField = document.getElementById("quantity");
const estimateElement = document.getElementById("order-estimate");
const statusElement = document.getElementById("inquiry-status");
const submitButton = document.getElementById("inquiry-submit");

// Reuse the same ID if a visitor retries after a network error or page refresh.
const SUBMISSION_ID_KEY = "savanna_bites_submission_id";

function getSubmissionId() {
    let id = sessionStorage.getItem(SUBMISSION_ID_KEY);
    if (!id) {
        id = (window.crypto && typeof window.crypto.randomUUID === "function")
            ? window.crypto.randomUUID()
            : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
        sessionStorage.setItem(SUBMISSION_ID_KEY, id);
    }
    return id;
}

function getSelectedUnitPrice() {
    const selectedOption = productField ? productField.selectedOptions[0] : null;
    return selectedOption ? Number(selectedOption.dataset.price || 0) : 0;
}

function updateOrderEstimate() {
    if (!estimateElement || !quantityField) return;
    const quantity = Math.max(0, Number(quantityField.value) || 0);
    const total = getSelectedUnitPrice() * quantity;
    estimateElement.textContent = "Estimated total: " + new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(total);
}

if (productField) productField.addEventListener("change", updateOrderEstimate);
if (quantityField) quantityField.addEventListener("input", updateOrderEstimate);
updateOrderEstimate();

if (inquiryForm) {
    inquiryForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!inquiryForm.reportValidity()) return;

        const formData = new FormData(inquiryForm);

        // Basic anti-spam honeypot: genuine visitors leave this blank.
        if (String(formData.get("website") || "").trim() !== "") return;

        const quantity = Number(formData.get("quantity"));
        const unitPrice = getSelectedUnitPrice();

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000 || !unitPrice) {
            statusElement.textContent = "Please select a meal and enter a valid quantity.";
            return;
        }

        if (!MAKE_WEBHOOK_URL) {
            statusElement.textContent = "Online enquiry submission is being set up. Please use the WhatsApp button below for now.";
            return;
        }

        const payload = {
            submission_id: getSubmissionId(),
            source: "Savanna Bites website",
            customer_name: String(formData.get("customer_name") || "").trim(),
            phone: String(formData.get("phone") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            product: String(formData.get("product") || ""),
            quantity: quantity,
            unit_price_ngn: unitPrice,
            total_estimate_ngn: quantity * unitPrice,
            currency: "NGN",
            notes: String(formData.get("notes") || "").trim(),
            submitted_at: new Date().toISOString()
        };

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        statusElement.textContent = "Sending your enquiry...";

        try {
            const response = await fetch(MAKE_WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error("The enquiry service returned an error.");
            }

            statusElement.textContent = "Thank you! Your enquiry has been sent.";
            sessionStorage.removeItem(SUBMISSION_ID_KEY);
            inquiryForm.reset();
            updateOrderEstimate();
        } catch (error) {
            console.error("Inquiry submission failed:", error);
            statusElement.textContent = "We couldn't confirm your submission. Please contact us using WhatsApp.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Enquiry";
        }
    });
}

// WEBSITE READY
console.log("Savanna Bites demonstration website is ready.");
