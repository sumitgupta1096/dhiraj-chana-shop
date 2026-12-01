import { Pool } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const pool = new Pool({ connectionString });

const data = [
  { name: 'Roasted Chana', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/refs/heads/main/roastedchana.avif' },
  { name: 'Kala Chana', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/kalachana.webp' },
  { name: 'Peanuts Plain', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/peanutsplain.webp' },
  { name: 'Salted Peanuts', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/saltedpeanuts.jpg' },
  { name: 'Masala Peanuts', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/masalapeanuts.jpg' },
  { name: 'Masala Dal', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/masaladal.jpg' },
  { name: 'Sada Daliya', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/sadadaliya.jpg' },
  { name: 'Vatana', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/vatana.jpg' },
  { name: 'Green Vatana', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/greenvatana.webp' },
  { name: 'Chana Jor Garam', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/chanajorgaram.jpg' },
  { name: 'Shing Bhujia', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/shingbhujia.jpg' },
  { name: 'Bhadang Kumura', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/bhadangkumura.webp' },
  { name: 'Makai', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/makai.webp' },
  { name: 'Nylon Sev', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/nylonsev.jpg' },
  { name: 'Aloo Sev', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/aloosev.jpg' },
  { name: 'Bhavnagari Gathiya', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/bhavnagarigathiya.jpg' },
  { name: 'Papadi Gathiya', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/papadigathiya.jpg' },
  { name: 'Mix Farsan', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/mixfarsan.jpg' },
  { name: 'Cornflake Chivda', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/cornflakechivda.jpg' },
  { name: 'Lasun Chivda', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/lasunchivda.jpeg' },
  { name: 'Khatte Mittha Mix', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/khattemithamix.webp' },
  { name: 'Chakli', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/chakli.jpg' },
  { name: 'Bhakarwadi', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/bhakarwadi.jpg' },
  { name: 'Soya Sticks', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/soyasticks.webp' },
  { name: 'Banana Wafer', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/bananawafer.jpg' },
  { name: 'Banana Mari', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/bananamari.jpg' },
  { name: 'Potato Wafer', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/potatowafer.webp' },
  { name: 'Potato Wafer Masala', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/potatowafermasala.jpg' },
  { name: 'Pani Puri', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/panipuri.jpg' },
  { name: 'Sev Puri', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/sevpuri.jpg' },
  { name: 'Sada Boondi', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/sadaboondi.jpg' },
  { name: 'Masala Boondi', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/masalaboondi.jpg' },
  { name: 'Rajgira', url: 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/rajgira.jpg' }
];

async function seed() {
  for (const item of data) {
    await pool.query(
      'UPDATE snacks SET image = $1 WHERE name = $2',
      [item.url, item.name]
    );
    console.log(`Updated ${item.name}`);
  }
  await pool.end();
}

seed().then(() => process.exit(0)).catch((err) => {
  console.error(err);
  process.exit(1);
});
