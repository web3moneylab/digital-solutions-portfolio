# Customer handover and launch checklist

Use this checklist when setting up the kit for a business or handing it over to a client.

## Business information
- [ ] Confirm the legal/business display name and preferred brand wording.
- [ ] Obtain the approved logo, colours and brand assets.
- [ ] Confirm business phone, WhatsApp, email, address and opening hours.
- [ ] Collect approved product/service names, descriptions, prices and images.
- [ ] Confirm currency, locale, delivery or appointment terms and any disclaimers.
- [ ] Confirm who is authorized to approve the final website.

## Website and content
- [ ] Choose and customize one of the four business presets.
- [ ] Replace every sample contact detail and catalogue item.
- [ ] Replace sample images with owned or licensed assets.
- [ ] Check mobile layout, navigation, spelling, links and image loading.
- [ ] Confirm estimate wording does not imply a final invoice or guaranteed availability.
- [ ] Add the business's privacy notice and any required business policies.

## Accounts and automation ownership
- [ ] Confirm the client owns or controls the hosting, Cloudflare, Make and Google accounts.
- [ ] Create a separate Worker, D1 database, Make webhook, scenario and spreadsheet for this business.
- [ ] Store the Make webhook only as the Worker secret; never in public website code.
- [ ] Restrict access to the spreadsheet and notification email.
- [ ] Document who maintains the website and automation after handover.

## Testing and approval
- [ ] Submit a clearly labelled test enquiry.
- [ ] Verify the Worker response and Make execution.
- [ ] Verify exactly one spreadsheet row and one notification email.
- [ ] Repeat the same submission ID and verify it is blocked before Make.
- [ ] Submit a fresh enquiry and verify it is processed normally.
- [ ] Test the WhatsApp fallback and a failed-request path.
- [ ] Obtain client approval of content and functionality before launch.

## Handover
- [ ] Provide the customized website files and setup documentation.
- [ ] Provide a list of account owners and renewal/usage considerations without sharing passwords.
- [ ] Explain how to update catalogue items and prices.
- [ ] Explain how to inspect failed Make executions and contact the maintainer.
- [ ] Agree support scope, response times and any ongoing maintenance fee.
- [ ] Remove test customer records where no longer needed.

Never send passwords, API keys, webhook URLs or secret values in a handover document. Use the provider's secure account invitation or secret-sharing process.
