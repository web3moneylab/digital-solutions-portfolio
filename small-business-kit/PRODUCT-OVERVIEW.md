# DigiNexa Small Business Website & Automation Kit

## Turn your business website into a simple enquiry channel

A customizable, mobile-friendly website starter for small businesses that want to showcase products or services and receive customer enquiries online.

Designed to be adapted for:
- Restaurants and food vendors
- Bakeries and cake businesses
- Cafés and coffee shops
- Salons and beauty businesses
- Fashion and clothing stores
- Retail shops and other service businesses

## What you receive

- Responsive website template (HTML, CSS and JavaScript).
- Four ready-to-customize business presets: restaurant, bakery, café, and retail/salon.
- Business configuration file for name, category, contact details, currency and catalogue.
- Product/service catalogue with prices and estimate calculations.
- Customer enquiry form with WhatsApp fallback.
- Cloudflare Worker source code for secure enquiry forwarding.
- Cloudflare D1 setup guide for atomic duplicate-submission protection.
- Make.com setup guide.
- Google Sheets and Gmail field-mapping instructions.
- Buyer installation guide, troubleshooting instructions, and testing checklist.
- Customer handover checklist for client setup, approval and launch.

## How the workflow works

1. A customer browses the business website.
2. The customer submits an enquiry for a product or service.
3. The website sends the enquiry to the business's Cloudflare Worker.
4. The Worker validates the request and reserves the submission ID in the business's D1 database.
5. The Worker forwards an accepted enquiry to the business's Make webhook.
6. Make adds the enquiry to the business's Google Sheet and sends an email notification.
7. Repeated submission IDs are blocked before they reach Make.

## What you need

Buyers set up and own their own:
- Website hosting or publishing account.
- Cloudflare account with Workers and D1.
- Make.com account.
- Google account for Sheets and Gmail.

The kit does not include paid subscriptions or third-party service credits. Availability and limits depend on each provider and buyer's plan.

## Important product boundaries

This is a customizable website and enquiry-automation starter. It is not:
- A hosted SaaS platform.
- A complete restaurant POS or inventory system.
- A payment gateway or checkout system.
- A guarantee of spam-free submissions or uninterrupted third-party services.

Payment integration, custom branding, advanced bot protection and bespoke workflow changes may require separate setup.

## Before going live

Buyers must replace all demo text, sample products, prices, images and contact details; connect their own accounts; publish a privacy notice; and test submissions, duplicate handling, notifications and fallback contact links.

## Support and customization

The files are designed to be adapted by the buyer or a web professional. Optional installation and customization services may be offered separately by DigiNexa.
