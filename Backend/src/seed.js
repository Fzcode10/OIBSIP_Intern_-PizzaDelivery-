/**
 * Seed script — run once to populate MongoDB with:
 *  - Menu pizzas (matching the frontend data.js)
 *  - Full inventory (bases, sauces, cheeses, vegetables)
 *  - One default admin account
 *
 * Usage: npm run seed
 * WARNING: Drops existing Pizza, Inventory, and Admin documents before seeding.
 */

require('./config/env'); // load + validate env vars
const connectDB = require('./config/db');
const Pizza = require('./models/Pizza');
const Inventory = require('./models/Inventory');
const Admin = require('./models/Admin');
const { SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_NAME } = require('./config/env');

// ─── Menu Pizzas (matching frontend data.js) ──────────────────────────────

const MENU_PIZZAS = [
  {
    name: 'Classic Margherita',
    description: 'Fresh organic tomato sauce, melted buffalo mozzarella, and vibrant basil leaves wood-fired to perfection.',
    basePrice: 14.99,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUyIN0F-iAmVKxX64DWqZYqWYvNPWZ8ydtG2opm4nACgj7NXXwFOGkgJ6fooRFko7GgsgtGAUUqda4DwR0_p2sscpjfVQk-xjE5KnmJNNcu8ur4YG7Vwzq2aiwyBoAY3CdjgFq588qZcCDCNNAVgnDwWdsDORDRYgZAWqvxSH6th8lC77gRizvIOLtPQTMbdRooMZdr-Y3XUPhrUf_zZkWtQxGES7o1Z8x1aosBSDrpmQ_5xptXizGrQ',
    badge: 'Best Seller',
    isVeg: true,
    spiceLevel: 0,
    rating: 4.8,
    category: 'Pizzas',
  },
  {
    name: 'Double Pepperoni',
    description: 'Crisp, curled pepperoni slices with bubbly golden mozzarella and red chili flakes.',
    basePrice: 16.99,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP2ToQqQuaaEpgHerlrwPaJw94KqYkt313_2TBhVtw2VUUaYQptwamwPEunwMpYT2Nj04iZE02Qv0v-5IvBKRODb_c210CuopuyqMi3zlki-L-lQNYNx3l2tRlDSZLdPvyxlU1OStshbxCCYFjGyAz7XQQcSOV2SEuz9IyK3kZeXRLU3Ogjzj-cJxApYAFX3jrmGIteGrgw4F8EcQriqBsJcKylnSPrl8am3KRoT34WmfIgtGQorGC6Q',
    badge: 'Spicy',
    isVeg: false,
    spiceLevel: 2,
    rating: 4.9,
    category: 'Pizzas',
  },
  {
    name: 'Veggie Supreme',
    description: 'Loaded with colorful bell peppers, red onions, black olives, and earthy mushrooms.',
    basePrice: 15.99,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2szROyu1SSbvbhp4W58irurZQBfDRaaqQqUjsgYsKVFlY7njihG2jddLGM0P6HSVUu3ZR6dJqZdm1SGOkjD5Oa0IcP9eF2a4kdqKh68OdpuucDSKgYTc8Pyzoc9Qfy-CGmrDsyFxnuaB4hxMMRpWawK2rg7_LDw3n_KP78bjvD0a3rTTV7ip1PYneAl9o9P7OnOgoF6rx-L3atHmvQhPejs-3mdz_hwb1drYL8uHer5bXQosrvMUQIQ',
    badge: 'Veggie',
    isVeg: true,
    spiceLevel: 0,
    rating: 4.5,
    category: 'Pizzas',
  },
  {
    name: 'Truffle Dream',
    description: 'White sauce base, mozzarella, sliced cremini mushrooms, and a rich drizzle of aromatic truffle oil.',
    basePrice: 18.99,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8G2zvw_03nXFTNkLVAXpa9S6lo-FhHSAf9o3OfaUnTVmRpqZemutSsCQHJr0Pf02fOOt6Wz6E1VTAyr_ra10GqUqvNVsWxf16y10n628f1hJMfucjxIlCtPWsWX70KQtI6YJFtP1IrmZURXRxivXKWdznHvakqjle1W-mxyJxvCchB2HTH1gTtwtBJ_YXs1VCDgfK-U5HwqJHuoFTcsk2z8mplg9lQdcZewfJnGH5_AKU5MXbULg8Ng',
    badge: 'Gourmet',
    isVeg: true,
    spiceLevel: 0,
    rating: 5.0,
    category: 'Pizzas',
  },
  {
    name: 'BBQ Chicken',
    description: 'Grilled chicken breast, red onions, fresh cilantro, and sweet smoked barbecue sauce over mozzarella.',
    basePrice: 17.49,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCshSa5yHbAS-pe1eaKXM15i1gN8JTJtQyov_9DqF20HGOrltYq4_BIJ_lJwHv7cWZqu7hyx9i3RL_VsssZ-aiohYA3KKTBhKgXJasKccaAa1hGFBhfTCa9kZo6tWwWyH8UNQUxdF44KJgi7B64b4wO64TOPtUd53sZKXwKc00XwrDJeCkllkARaPxpKFGY1nBFCexjejkkXZCwSN2WFmuU_si6AFgKgpfcf422ZVSOBRIIkHF-T6R1Q',
    badge: 'Popular',
    isVeg: false,
    spiceLevel: 1,
    rating: 4.7,
    category: 'Pizzas',
  },
  {
    name: 'Buffalo Heat',
    description: 'Tangy buffalo sauce base, tender chicken strips, ranch drizzle, and chopped celery leaves.',
    basePrice: 16.99,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARufg91rzyhqL0VA9yk_EjXJDVnI23X1c8kH9qRMnRUUvN2EvZ6HHA9h5R6QkUH53_ZwowWcAKuOGiWRNTv4phNd7HAZDodDwaBpdW95-5fVY4Cj1YVJ4SFokwQP0VRVGyozuPE8I4FWUwel-VtgHlXU6KicY7upJfIADEOV7w1-1_Al6ClBamoxkB4EDTwmRO5EvKApysfVJ2NcZ_v3CMcteRn2P8R58UZedGrTqjjRsmlnbIdlo7dw',
    badge: 'Extra Hot',
    isVeg: false,
    spiceLevel: 3,
    rating: 4.9,
    category: 'Pizzas',
  },
];

// ─── Inventory Items ───────────────────────────────────────────────────────

const INVENTORY_ITEMS = [
  // Bases
  { category: 'base', name: 'Classic Thin Crust', stockQuantity: 50, unit: 'units', lowStockThreshold: 20 },
  { category: 'base', name: 'Hand Tossed', stockQuantity: 50, unit: 'units', lowStockThreshold: 20 },
  { category: 'base', name: 'Stuffed Crust', stockQuantity: 40, unit: 'units', lowStockThreshold: 15 },
  { category: 'base', name: 'Gluten Free Base', stockQuantity: 30, unit: 'units', lowStockThreshold: 10 },
  { category: 'base', name: 'Whole Wheat Base', stockQuantity: 35, unit: 'units', lowStockThreshold: 15 },

  // Sauces
  { category: 'sauce', name: 'Tomato Marinara', stockQuantity: 40, unit: 'units', lowStockThreshold: 15 },
  { category: 'sauce', name: 'White Garlic Cream', stockQuantity: 35, unit: 'units', lowStockThreshold: 15 },
  { category: 'sauce', name: 'BBQ Sauce', stockQuantity: 30, unit: 'units', lowStockThreshold: 12 },
  { category: 'sauce', name: 'Basil Pesto', stockQuantity: 25, unit: 'units', lowStockThreshold: 10 },
  { category: 'sauce', name: 'Buffalo Hot Sauce', stockQuantity: 28, unit: 'units', lowStockThreshold: 10 },

  // Cheeses
  { category: 'cheese', name: 'Mozzarella', stockQuantity: 60, unit: 'units', lowStockThreshold: 20 },
  { category: 'cheese', name: 'Cheddar', stockQuantity: 40, unit: 'units', lowStockThreshold: 15 },
  { category: 'cheese', name: 'Vegan Cheese', stockQuantity: 20, unit: 'units', lowStockThreshold: 8 },

  // Vegetables
  { category: 'vegetable', name: 'Onion', stockQuantity: 80, unit: 'units', lowStockThreshold: 25 },
  { category: 'vegetable', name: 'Bell Pepper', stockQuantity: 70, unit: 'units', lowStockThreshold: 25 },
  { category: 'vegetable', name: 'Mushroom', stockQuantity: 60, unit: 'units', lowStockThreshold: 20 },
  { category: 'vegetable', name: 'Black Olives', stockQuantity: 50, unit: 'units', lowStockThreshold: 15 },
  { category: 'vegetable', name: 'Corn', stockQuantity: 55, unit: 'units', lowStockThreshold: 20 },
  { category: 'vegetable', name: 'Jalapeño', stockQuantity: 40, unit: 'units', lowStockThreshold: 15 },
  { category: 'vegetable', name: 'Spinach', stockQuantity: 45, unit: 'units', lowStockThreshold: 15 },
  { category: 'vegetable', name: 'Tomato', stockQuantity: 65, unit: 'units', lowStockThreshold: 20 },
];

// ─── Seed Function ─────────────────────────────────────────────────────────

async function seed() {
  console.log('\n🌱 Starting seed...\n');
  await connectDB();

  // Clear existing data
  await Pizza.deleteMany({});
  await Inventory.deleteMany({});
  console.log('✅ Cleared existing Pizza and Inventory records');

  // Seed pizzas
  await Pizza.insertMany(MENU_PIZZAS);
  console.log(`✅ Seeded ${MENU_PIZZAS.length} menu pizzas`);

  // Seed inventory
  await Inventory.insertMany(INVENTORY_ITEMS);
  console.log(`✅ Seeded ${INVENTORY_ITEMS.length} inventory items`);

  // Seed admin account (skip if already exists)
  const existingAdmin = await Admin.findOne({ email: SEED_ADMIN_EMAIL });
  if (existingAdmin) {
    console.log(`ℹ️  Admin already exists: ${SEED_ADMIN_EMAIL}`);
  } else {
    await Admin.create({
      name: SEED_ADMIN_NAME,
      email: SEED_ADMIN_EMAIL,
      passwordHash: SEED_ADMIN_PASSWORD, // model pre-save hook will hash this
    });
    console.log(`✅ Admin account created: ${SEED_ADMIN_EMAIL}`);
    console.log(`   Password: ${SEED_ADMIN_PASSWORD} (from SEED_ADMIN_PASSWORD env var)`);
  }

  console.log('\n🎉 Seed complete!\n');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
