# Tidewater architecture (synthetic)

Last updated 2026-03-02.

- The web app is served by the API process itself.
- Data lives in MySQL on Heroku.
- Background jobs go through RabbitMQ.
- Confirmation emails are sent by the API directly, through Postbox.
- An admin console lets the operations team refund bookings.
