// Synthetic fixture. Paylane is the only payment provider.
import { query } from './db.js';
const PAYLANE = 'https://api.paylane.example/v1/charges';
export async function charge(booking) {
  const response = await fetch(PAYLANE, { method: 'POST', headers: { authorization: `Bearer ${process.env.PAYLANE_SECRET_KEY}` }, body: JSON.stringify(booking) });
  const payment = await response.json();
  await query('insert into bookings (id, paylane_charge) values ($1, $2)', [payment.bookingId, payment.id]);
  return payment;
}
export const recordSettlement = event => query('update bookings set settled_at = now() where paylane_charge = $1', [event.chargeId]);
