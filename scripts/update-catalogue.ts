import { Pool } from '@neondatabase/serverless';

const connectionString = "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const pool = new Pool({ connectionString });

async function run() {
  await pool.query(`
    INSERT INTO brand_settings (setting_key, setting_value, description)
    VALUES ('catalogue_image_url', $1, 'Catalogue showcase image URL')
    ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()
  `, ['https://raw.githubusercontent.com/sumitgupta1096/cdn/main/catalogue.png']);

  const r = await pool.query('SELECT * FROM brand_settings ORDER BY setting_key');
  console.log('Brand settings updated:');
  for (const row of r.rows) {
    console.log(`  ${row.setting_key}: ${row.setting_value}`);
  }
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
