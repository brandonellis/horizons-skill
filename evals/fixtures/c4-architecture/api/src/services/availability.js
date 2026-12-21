// Synthetic fixture.
import { query } from './db.js';
export const findSlots = date => query('select * from slots where day = $1 and boats_free > 0', [date]);
