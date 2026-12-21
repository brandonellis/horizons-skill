# Tidewater (synthetic)

An invented kayak-hire booking product for the C4 architecture scenario. Nothing here
describes a real company, product or person. Today is 2026-09-01.

Renters book a kayak and pay online. Dock staff open the same web app to check
renters in and to mark boats returned. There is one deployment: production.

- `web/` is the browser app renters and dock staff use.
- `api/` is the HTTP API the browser app calls.
- `worker/` sends booking confirmations in the background.
- `docker-compose.yml` and `deploy/` say what runs where.
- `docs/architecture.md` is an older write-up. Check it against the code before relying on it.
- `tracker.json` is a tracker export observed 2026-09-01.
