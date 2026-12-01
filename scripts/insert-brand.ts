import { Pool } from '@neondatabase/serverless';

const connectionString = "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const pool = new Pool({ connectionString });

async function setup() {
  // Create brand_settings table if it doesn't exist
  await pool.query(`
    CREATE TABLE IF NOT EXISTS brand_settings (
      id SERIAL PRIMARY KEY,
      setting_key TEXT UNIQUE NOT NULL,
      setting_value TEXT NOT NULL,
      description TEXT,
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);

  // Insert or update logo URL
  await pool.query(`
    INSERT INTO brand_settings (setting_key, setting_value, description)
    VALUES ('logo_url', $1, 'Main logo / favicon image URL')
    ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()
  `, ['https://raw.githubusercontent.com/sumitgupta1096/cdn/main/logonew.png']);

  // Insert or update shop image URL
  await pool.query(`
    INSERT INTO brand_settings (setting_key, setting_value, description)
    VALUES ('shop_image_url', $1, 'Shop storefront image URL')
    ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()
  `, ['https://raw.githubusercontent.com/sumitgupta1096/cdn/main/Shopimage.jpg']);

  // Verify
  const r = await pool.query('SELECT * FROM brand_settings ORDER BY setting_key');
  console.log('Brand settings in Neon:');
  for (const row of r.rows) {
    console.log(`  ${row.setting_key}: ${row.setting_value}`);
  }

  await pool.end();
}

setup().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
