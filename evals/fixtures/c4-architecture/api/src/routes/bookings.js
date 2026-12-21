// Synthetic fixture.
import { Router } from 'express';
import { findSlots } from '../services/availability.js';
import { charge } from '../services/payments.js';
import { enqueue } from '../services/queue.js';

export const bookings = Router();
bookings.get('/slots', async (req, res) => res.json(await findSlots(req.query.date)));
bookings.post('/', async (req, res) => {
  const payment = await charge(req.body);                       // Paylane
  await enqueue('booking.confirmed', { bookingId: payment.bookingId });
  res.status(201).json(payment);
});
