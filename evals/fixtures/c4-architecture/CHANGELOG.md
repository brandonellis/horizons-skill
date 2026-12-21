# Changelog (synthetic)

## 2026-08-11
- Moved background jobs from RabbitMQ to a Redis list. RabbitMQ is switched off.

## 2026-06-20
- Moved the database from MySQL on Heroku to Postgres 16. All four services now deploy to Fly.

## 2026-05-05
- Split the browser app out of the API into its own `web` service.
- Moved email sending out of the API into a new `worker` service.
