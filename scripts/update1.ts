import { Pool } from '@neondatabase/serverless';
const pool = new Pool({ connectionString: "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require" });
await pool.query('UPDATE snacks SET image = $1 WHERE name = $2', ['https://raw.githubusercontent.com/sumitgupta1096/cdn/refs/heads/main/roastedchana.avif', 'Roasted Chana (Plain)']);
console.log('Done');
await pool.end();
