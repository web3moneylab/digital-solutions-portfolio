/**
 * DigiNexa Small Business Kit — buyer-owned Cloudflare Worker
 *
 * Required Worker settings:
 *   Variable: ALLOWED_ORIGINS = https://your-business-site.example
 *   Secret:   MAKE_WEBHOOK_URL = buyer's own Make custom webhook URL
 *
 * Keep the Make URL in a Worker secret. Never put it in public website files.
 */
const MAX_BODY_BYTES = 12 * 1024;

function json(data, status, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin"
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function allowedOrigin(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin || !env.ALLOWED_ORIGINS) return null;

  const allowed = env.ALLOWED_ORIGINS
    .split(",")
    .map(value => value.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return allowed.includes(origin.replace(/\/$/, "")) ? origin : null;
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validPayload(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;

  const name = cleanText(data.customer_name, 80);
  const phone = cleanText(data.phone, 24);
  const item = cleanText(data.item, 120);
  const submissionId = cleanText(data.submission_id, 80);
  const quantity = Number(data.quantity);
  const unitPrice = Number(data.unit_price);
  const total = Number(data.total_estimate);
  const currency = cleanText(data.currency, 3);

  if (name.length < 2 || phone.replace(/\D/g, "").length < 7) return false;
  if (!/^[+0-9() .-]{7,24}$/.test(phone)) return false;
  if (!item || !/^[A-Za-z0-9_-]{12,80}$/.test(submissionId)) return false;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) return false;
  if (!Number.isFinite(unitPrice) || unitPrice < 0 || unitPrice > 1000000000) return false;
  if (!Number.isFinite(total) || total < 0 || Math.abs(total - quantity * unitPrice) > 0.01) return false;
  if (!/^[A-Z]{3}$/.test(currency)) return false;

  const email = cleanText(data.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  if (typeof data.notes !== "undefined" && typeof data.notes !== "string") return false;

  return true;
}

export default {
  async fetch(request, env) {
    const origin = allowedOrigin(request, env);

    if (request.method === "OPTIONS") {
      if (!origin) return json({ success: false, error: "Origin not allowed" }, 403);
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    if (!origin) return json({ success: false, error: "Origin not allowed" }, 403);
    if (request.method !== "POST") return json({ success: false, error: "Method not allowed" }, 405);
    if (!env.MAKE_WEBHOOK_URL) {
      console.error(JSON.stringify({ event: "configuration_error", reason: "MAKE_WEBHOOK_URL missing" }));
      return json({ success: false, error: "Service is not configured" }, 503, origin);
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return json({ success: false, error: "Content-Type must be application/json" }, 415, origin);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ success: false, error: "Request too large" }, 413, origin);
    }

    let raw;
    try {
      raw = await request.text();
    } catch {
      return json({ success: false, error: "Could not read request" }, 400, origin);
    }
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return json({ success: false, error: "Request too large" }, 413, origin);
    }

    let incoming;
    try {
      incoming = JSON.parse(raw);
    } catch {
      return json({ success: false, error: "Invalid JSON" }, 400, origin);
    }

    if (!validPayload(incoming)) {
      return json({ success: false, error: "Please check the enquiry details" }, 400, origin);
    }

    // Rebuild the payload from approved fields; do not forward arbitrary input.
    const payload = {
      submission_id: cleanText(incoming.submission_id, 80),
      source: cleanText(incoming.source, 120),
      business_name: cleanText(incoming.business_name, 100),
      business_type: cleanText(incoming.business_type, 80),
      customer_name: cleanText(incoming.customer_name, 80),
      phone: cleanText(incoming.phone, 24),
      email: cleanText(incoming.email, 120),
      item: cleanText(incoming.item, 120),
      quantity: Number(incoming.quantity),
      unit_price: Number(incoming.unit_price),
      total_estimate: Number(incoming.total_estimate),
      currency: cleanText(incoming.currency, 3),
      notes: cleanText(incoming.notes, 1000),
      submitted_at: cleanText(incoming.submitted_at, 40)
    };

    if (!env.DB) {
      console.error(JSON.stringify({ event: "configuration_error", reason: "D1 binding DB missing" }));
      return json({ success: false, error: "Service is not configured" }, 503, origin);
    }

    // Atomically reserve the ID. The primary key prevents concurrent duplicates.
    let reservation;
    try {
      reservation = await env.DB
        .prepare("INSERT OR IGNORE INTO processed_submissions (submission_id) VALUES (?)")
        .bind(payload.submission_id)
        .run();
    } catch (error) {
      console.error(JSON.stringify({
        event: "deduplication_store_error",
        message: error instanceof Error ? error.message : "Unknown error"
      }));
      return json({ success: false, error: "Enquiry service temporarily unavailable" }, 503, origin);
    }

    if (!reservation.meta || reservation.meta.changes !== 1) {
      return json({ success: true, message: "Enquiry already received", duplicate: true }, 200, origin);
    }

    try {
      const upstream = await fetch(env.MAKE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "manual"
      });

      if (!upstream.ok) {
        // A definite upstream rejection releases the ID so the visitor can retry.
        await env.DB
          .prepare("DELETE FROM processed_submissions WHERE submission_id = ?")
          .bind(payload.submission_id)
          .run();
        console.error(JSON.stringify({ event: "make_forward_failed", status: upstream.status }));
        return json({ success: false, error: "Enquiry could not be forwarded" }, 502, origin);
      }

      console.log(JSON.stringify({ event: "enquiry_forwarded", submission_id: payload.submission_id }));
      return json({ success: true, message: "Enquiry received" }, 200, origin);
    } catch (error) {
      // Keep the reservation after an ambiguous network failure to avoid duplicate forwarding.
      console.error(JSON.stringify({
        event: "make_forward_error",
        message: error instanceof Error ? error.message : "Unknown error"
      }));
      return json({ success: false, error: "Enquiry status could not be confirmed. Please contact the business before retrying." }, 502, origin);
    }
  }
};
