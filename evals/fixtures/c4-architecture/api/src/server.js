// Synthetic fixture.
import express from 'express';
import { bookings } from './routes/bookings.js';
import { checkin } from './routes/checkin.js';
import { paylaneWebhook } from './routes/webhooks.js';

const app = express();
app.use('/api/bookings', bookings);        // renters: create and view bookings
app.use('/api/checkin', checkin);          // dock staff: check in, mark returned
app.use('/webhooks/paylane', paylaneWebhook);
app.listen(3000);
