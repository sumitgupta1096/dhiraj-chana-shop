import { Pool } from '@neondatabase/serverless';
const pool = new Pool({ connectionString: "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require" });
const r = await pool.query('SELECT id, name, category, image FROM snacks ORDER BY id');
console.log('Total products:', r.rows.length);
for (const row of r.rows) console.log(row.id, '|', row.name, '|', row.category, '|', row.image?.substring(0, 60));
await pool.end();
