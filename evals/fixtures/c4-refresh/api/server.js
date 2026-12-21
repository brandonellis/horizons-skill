// Synthetic fixture.
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { sendReceipt } from './mailer.js';

const db = new DatabaseSync(process.env.DATABASE_FILE);
createServer(async (request, response) => {
  if (request.url === '/listings') return response.end(JSON.stringify(db.prepare('select * from listings').all()));
  if (request.url.startsWith('/reserve/')) {
    const id = request.url.split('/').pop();
    db.prepare('update listings set reserved = 1 where id = ?').run(id);
    await sendReceipt(id);
    return response.end('reserved');
  }
  response.statusCode = 404; response.end();
}).listen(4000);
