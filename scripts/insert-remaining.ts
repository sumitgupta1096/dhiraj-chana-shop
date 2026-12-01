import { Pool } from '@neondatabase/serverless';

const connectionString = "postgresql://neondb_owner:npg_eXdLrQ7nG5JO@ep-round-brook-bin1w96u-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const pool = new Pool({ connectionString });

const data = [
  { name: 'Kala Chana', category: 'Legumes', description: 'Traditional black chickpeas roasted with a pinch of salt, a protein-rich everyday snack.', basePrice: 35, packSizes: [{ size: '250g', weight: '250g', price: 35 }, { size: '500g', weight: '500g', price: 65 }, { size: '1kg', weight: '1kg', price: 120 }], url: 'kalachana.webp' },
  { name: 'Peanuts Plain', category: 'Snacks', description: 'Crunchy plain roasted peanuts, lightly salted for a simple and tasty treat.', basePrice: 40, packSizes: [{ size: '250g', weight: '250g', price: 40 }, { size: '500g', weight: '500g', price: 75 }, { size: '1kg', weight: '1kg', price: 140 }], url: 'peanutsplain.webp' },
  { name: 'Salted Peanuts', category: 'Snacks', description: 'Premium peanuts roasted and tossed with fine salt for that perfect savory crunch.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'saltedpeanuts.jpg' },
  { name: 'Masala Dal', category: 'Legumes', description: 'Crispy roasted lentils seasoned with aromatic Indian spices.', basePrice: 50, packSizes: [{ size: '250g', weight: '250g', price: 50 }, { size: '500g', weight: '500g', price: 95 }, { size: '1kg', weight: '1kg', price: 180 }], url: 'masaladal.jpg' },
  { name: 'Sada Daliya', category: 'Snacks', description: 'Lightly roasted broken wheat, a crunchy and wholesome tea-time snack.', basePrice: 30, packSizes: [{ size: '250g', weight: '250g', price: 30 }, { size: '500g', weight: '500g', price: 55 }, { size: '1kg', weight: '1kg', price: 100 }], url: 'sadadaliya.jpg' },
  { name: 'Vatana', category: 'Legumes', description: 'Roasted green peas seasoned for a classic Indian street-style snack.', basePrice: 40, packSizes: [{ size: '250g', weight: '250g', price: 40 }, { size: '500g', weight: '500g', price: 75 }, { size: '1kg', weight: '1kg', price: 140 }], url: 'vatana.jpg' },
  { name: 'Green Vatana', category: 'Legumes', description: 'Fresh green peas roasted to perfection with a hint of seasoning.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'greenvatana.webp' },
  { name: 'Chana Jor Garam', category: 'Snacks', description: 'Roasted flattened chickpeas tossed in tangy masala, a nostalgic favorite.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'chanajorgaram.jpg' },
  { name: 'Shing Bhujia', category: 'Snacks', description: 'Crispy gram flour noodles spiced with traditional Indian seasonings.', basePrice: 50, packSizes: [{ size: '250g', weight: '250g', price: 50 }, { size: '500g', weight: '500g', price: 95 }, { size: '1kg', weight: '1kg', price: 180 }], url: 'shingbhujia.jpg' },
  { name: 'Bhadang Kumura', category: 'Snacks', description: 'A specialty Maharashtrian crunchy snack mix with a burst of flavors.', basePrice: 60, packSizes: [{ size: '250g', weight: '250g', price: 60 }, { size: '500g', weight: '500g', price: 110 }, { size: '1kg', weight: '1kg', price: 200 }], url: 'bhadangkumura.webp' },
  { name: 'Makai', category: 'Snacks', description: 'Crispy roasted corn kernels, lightly salted for a light and crunchy bite.', basePrice: 35, packSizes: [{ size: '250g', weight: '250g', price: 35 }, { size: '500g', weight: '500g', price: 65 }, { size: '1kg', weight: '1kg', price: 120 }], url: 'makai.webp' },
  { name: 'Nylon Sev', category: 'Snacks', description: 'Extra thin and crispy gram flour sev that melts in your mouth.', basePrice: 40, packSizes: [{ size: '200g', weight: '200g', price: 40 }, { size: '500g', weight: '500g', price: 90 }, { size: '1kg', weight: '1kg', price: 170 }], url: 'nylonsev.jpg' },
  { name: 'Aloo Sev', category: 'Snacks', description: 'Crunchy potato-based sev with a savory spice blend.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'aloosev.jpg' },
  { name: 'Bhavnagari Gathiya', category: 'Snacks', description: 'Traditional Gujarati thick and crispy gathiya from Bhavnagar.', basePrice: 50, packSizes: [{ size: '250g', weight: '250g', price: 50 }, { size: '500g', weight: '500g', price: 95 }, { size: '1kg', weight: '1kg', price: 180 }], url: 'bhavnagarigathiya.jpg' },
  { name: 'Papadi Gathiya', category: 'Snacks', description: 'Light and flaky gathiya strips, perfect for snacking or with tea.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'papadigathiya.jpg' },
  { name: 'Mix Farsan', category: 'Snacks', description: 'A delightful assortment of mixed Gujarati farsan and savories.', basePrice: 70, packSizes: [{ size: '250g', weight: '250g', price: 70 }, { size: '500g', weight: '500g', price: 130 }, { size: '1kg', weight: '1kg', price: 240 }], url: 'mixfarsan.jpg' },
  { name: 'Cornflake Chivda', category: 'Snacks', description: 'Crispy cornflakes mixed with nuts, curry leaves, and spices.', basePrice: 55, packSizes: [{ size: '250g', weight: '250g', price: 55 }, { size: '500g', weight: '500g', price: 100 }, { size: '1kg', weight: '1kg', price: 190 }], url: 'cornflakechivda.jpg' },
  { name: 'Lasun Chivda', category: 'Snacks', description: 'Crunchy chivda with a bold garlic flavor punch.', basePrice: 60, packSizes: [{ size: '250g', weight: '250g', price: 60 }, { size: '500g', weight: '500g', price: 110 }, { size: '1kg', weight: '1kg', price: 200 }], url: 'lasunchivda.jpeg' },
  { name: 'Khatte Mittha Mix', category: 'Snacks', description: 'A perfect balance of tangy and sweet flavors in every bite.', basePrice: 65, packSizes: [{ size: '250g', weight: '250g', price: 65 }, { size: '500g', weight: '500g', price: 120 }, { size: '1kg', weight: '1kg', price: 220 }], url: 'khattemithamix.webp' },
  { name: 'Chakli', category: 'Snacks', description: 'Spiral-shaped crispy rice flour snack, a Diwali classic.', basePrice: 60, packSizes: [{ size: '200g', weight: '200g', price: 60 }, { size: '500g', weight: '500g', price: 140 }, { size: '1kg', weight: '1kg', price: 260 }], url: 'chakli.jpg' },
  { name: 'Bhakarwadi', category: 'Snacks', description: 'Spiral savory rolls stuffed with spicy coconut and sesame filling.', basePrice: 80, packSizes: [{ size: '200g', weight: '200g', price: 80 }, { size: '500g', weight: '500g', price: 190 }, { size: '1kg', weight: '1kg', price: 360 }], url: 'bhakarwadi.jpg' },
  { name: 'Soya Sticks', category: 'Snacks', description: 'Crunchy soya-based sticks, a protein-packed savory snack.', basePrice: 45, packSizes: [{ size: '250g', weight: '250g', price: 45 }, { size: '500g', weight: '500g', price: 85 }, { size: '1kg', weight: '1kg', price: 160 }], url: 'soyasticks.webp' },
  { name: 'Banana Wafer', category: 'Snacks', description: 'Thinly sliced raw banana wafers, fried to golden perfection.', basePrice: 50, packSizes: [{ size: '200g', weight: '200g', price: 50 }, { size: '500g', weight: '500g', price: 110 }, { size: '1kg', weight: '1kg', price: 200 }], url: 'bananawafer.jpg' },
  { name: 'Banana Mari', category: 'Snacks', description: 'Sweet banana-flavored crispy biscuit snacks.', basePrice: 40, packSizes: [{ size: '200g', weight: '200g', price: 40 }, { size: '500g', weight: '500g', price: 90 }, { size: '1kg', weight: '1kg', price: 170 }], url: 'bananamari.jpg' },
  { name: 'Potato Wafer', category: 'Snacks', description: 'Classic thin and crispy potato wafers, lightly salted.', basePrice: 45, packSizes: [{ size: '200g', weight: '200g', price: 45 }, { size: '500g', weight: '500g', price: 100 }, { size: '1kg', weight: '1kg', price: 190 }], url: 'potatowafer.webp' },
  { name: 'Potato Wafer Masala', category: 'Snacks', description: 'Potato wafers tossed in a zesty masala blend.', basePrice: 50, packSizes: [{ size: '200g', weight: '200g', price: 50 }, { size: '500g', weight: '500g', price: 110 }, { size: '1kg', weight: '1kg', price: 200 }], url: 'potatowafermasala.jpg' },
  { name: 'Pani Puri', category: 'Snacks', description: 'Crispy hollow puris ready to be filled with spicy tamarind water.', basePrice: 60, packSizes: [{ size: '200g', weight: '200g', price: 60 }, { size: '500g', weight: '500g', price: 140 }, { size: '1kg', weight: '1kg', price: 260 }], url: 'panipuri.jpg' },
  { name: 'Sev Puri', category: 'Snacks', description: 'Crispy puri bases topped with sev, onions, and tangy chutneys.', basePrice: 65, packSizes: [{ size: '200g', weight: '200g', price: 65 }, { size: '500g', weight: '500g', price: 150 }, { size: '1kg', weight: '1kg', price: 280 }], url: 'sevpuri.jpg' },
  { name: 'Sada Boondi', category: 'Specials', description: 'Plain crispy gram flour droplets, perfect for chaat or raita.', basePrice: 40, packSizes: [{ size: '200g', weight: '200g', price: 40 }, { size: '500g', weight: '500g', price: 90 }, { size: '1kg', weight: '1kg', price: 170 }], url: 'sadaboondi.jpg' },
  { name: 'Masala Boondi', category: 'Specials', description: 'Spiced crispy boondi with a flavorful masala coating.', basePrice: 45, packSizes: [{ size: '200g', weight: '200g', price: 45 }, { size: '500g', weight: '500g', price: 100 }, { size: '1kg', weight: '1kg', price: 190 }], url: 'masalaboondi.jpg' },
  { name: 'Rajgira', category: 'Specials', description: 'Light and crispy amaranth puffs, a nutritious fasting-friendly snack.', basePrice: 55, packSizes: [{ size: '200g', weight: '200g', price: 55 }, { size: '500g', weight: '500g', price: 130 }, { size: '1kg', weight: '1kg', price: 240 }], url: 'rajgira.jpg' }
];

const BASE_URL = 'https://raw.githubusercontent.com/sumitgupta1096/cdn/d0eac2bf79a53b0a0b60756654c33bcf3e743ec7/';

async function insert() {
  for (const item of data) {
    const packSizesJson = JSON.stringify(item.packSizes);
    await pool.query(
      `INSERT INTO snacks (name, category, description, image, base_price, pack_sizes)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [item.name, item.category, item.description, BASE_URL + item.url, item.basePrice, packSizesJson]
    );
    console.log(`Inserted: ${item.name}`);
  }
  console.log('\nAll products inserted successfully!');
  await pool.end();
}

insert().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
