// Synthetic fixture.
import { Router } from 'express';
import { query } from '../services/db.js';

export const checkin = Router();
checkin.post('/:bookingId', async (req, res) => {
  await query('update bookings set checked_in_at = now() where id = $1', [req.params.bookingId]);
  res.sendStatus(204);
});
