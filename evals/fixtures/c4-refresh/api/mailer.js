// Synthetic fixture. Added 2026-09-15 (SYN-9): a receipt email for every reservation.
export const sendReceipt = listingId => fetch('https://api.postbox.example/send', {
  method: 'POST',
  headers: { authorization: `Bearer ${process.env.POSTBOX_API_KEY}` },
  body: JSON.stringify({ template: 'reservation-receipt', listingId }),
});
