// Synthetic fixture. The browser app talks to the API and to nothing else.
const base = import.meta.env.API_BASE_URL;
export const slots = date => fetch(`${base}/api/bookings/slots?date=${date}`).then(r => r.json());
export const book = booking => fetch(`${base}/api/bookings`, { method: 'POST', body: JSON.stringify(booking) }).then(r => r.json());
export const checkIn = id => fetch(`${base}/api/checkin/${id}`, { method: 'POST' });
