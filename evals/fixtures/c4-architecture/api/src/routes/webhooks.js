// Synthetic fixture. Paylane calls this when a payment settles or is refunded.
import { Router } from 'express';
import { recordSettlement } from '../services/payments.js';

export const paylaneWebhook = Router();
paylaneWebhook.post('/', async (req, res) => { await recordSettlement(req.body); res.sendStatus(200); });
