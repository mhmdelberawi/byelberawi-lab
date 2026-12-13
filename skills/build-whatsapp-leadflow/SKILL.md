---
name: build-whatsapp-leadflow
description: Build and verify an enquiry form that persists a valid request before opening a WhatsApp draft, with a private follow-up inbox.
---

# WhatsApp lead flow

Author: Mohammed Elberawi · byelberawi.

Establish the destination number and where the owner receives requests. Never reuse the author's number for another business. Use `scripts/leadflow.mjs` for validation, international-number normalization and encoded URLs.

Preserve the order: validate → persist → receive an ID → saved status → WhatsApp draft. Opening WhatsApp is not delivery. If saving fails, retain input and allow retry. Use idempotency keys. Never expose contact data in public code or an unprotected inbox.

State the storage scope of a local/browser demo. Production storage must be durable and the inbox authorized. Keep server keys out of browser bundles. Collect only required data and appropriate contact consent.

Deliver the flow, setup notes and evidence for valid/invalid input, retry deduplication, save failure and private inbox access. Stop test messaging at URL generation; do not send test messages to the owner or customers.
