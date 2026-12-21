// Synthetic fixture. Reads jobs from Redis and sends the confirmation email through Postbox.
import Redis from 'ioredis';
import pg from 'pg';

const redis = new Redis(process.env.REDIS_URL);
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });

for (;;) {
  const [, raw] = await redis.brpop('jobs', 0);
  const job = JSON.parse(raw);
  if (job.type !== 'booking.confirmed') continue;
  const { rows: [booking] } = await db.query('select email, slot from bookings where id = $1', [job.payload.bookingId]);
  await fetch('https://api.postbox.example/send', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.POSTBOX_API_KEY}` },
    body: JSON.stringify({ to: booking.email, template: 'booking-confirmed', slot: booking.slot }),
  });
}
