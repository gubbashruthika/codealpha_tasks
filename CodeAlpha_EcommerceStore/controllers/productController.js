const Product = require('../models/Product');

const sampleProducts = [
  {
    _id: '665000000000000000000001',
    name: 'Everyday Cotton Tote',
    description: 'A roomy reusable tote with reinforced stitching for errands, books, and daily essentials.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 24,
  },
  {
    _id: '665000000000000000000007',
    name: 'Canvas Backpack',
    description: 'Durable backpack with padded straps, laptop space, and everyday storage pockets.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 18,
  },
  {
    _id: '665000000000000000000008',
    name: 'Travel Duffel Bag',
    description: 'Spacious weekend duffel with zip compartments and a comfortable shoulder strap.',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 14,
  },
  {
    _id: '665000000000000000000009',
    name: 'Leather Sling Bag',
    description: 'Compact crossbody sling bag for cards, phone, keys, and daily carry items.',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 20,
  },
  {
    _id: '665000000000000000000010',
    name: 'Laptop Messenger Bag',
    description: 'Structured messenger bag with a padded laptop sleeve and smart organizer sections.',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 10,
  },
  {
    _id: '665000000000000000000002',
    name: 'Minimal Desk Lamp',
    description: 'Warm LED task lighting with a compact metal body for study tables and work desks.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 12,
  },
  {
    _id: '665000000000000000000006',
    name: 'Aroma Candle Set',
    description: 'A set of three soy wax candles with calm, fresh fragrances for cozy evenings.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 20,
  },
  {
    _id: '665000000000000000000011',
    name: 'Cotton Cushion Pair',
    description: 'Soft cushion covers with inserts for sofas, chairs, and reading corners.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 26,
  },
  {
    _id: '665000000000000000000012',
    name: 'Wall Clock',
    description: 'Clean round wall clock with quiet movement and a modern matte finish.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 16,
  },
  {
    _id: '665000000000000000000013',
    name: 'Storage Basket',
    description: 'Woven storage basket for blankets, laundry, toys, and household organization.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 22,
  },
  {
    _id: '665000000000000000000003',
    name: 'Wireless Headphones',
    description: 'Comfortable over-ear headphones with balanced sound and long battery life.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 18,
  },
  {
    _id: '665000000000000000000014',
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with rich sound, simple controls, and all-day battery backup.',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 19,
  },
  {
    _id: '665000000000000000000015',
    name: 'Smart Watch',
    description: 'Fitness-ready smartwatch with activity tracking, alerts, and a bright display.',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 13,
  },
  {
    _id: '665000000000000000000016',
    name: 'USB-C Fast Charger',
    description: 'Compact wall charger with quick charging support for phones and accessories.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 35,
  },
  {
    _id: '665000000000000000000017',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with smooth tracking and silent click buttons.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 28,
  },
  {
    _id: '665000000000000000000004',
    name: 'Ceramic Coffee Mug',
    description: 'Matte glazed mug with a comfortable handle and a 350 ml capacity.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 30,
  },
  {
    _id: '665000000000000000000018',
    name: 'Wooden Cutting Board',
    description: 'Smooth wooden board for chopping vegetables, fruits, bread, and cheese.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 21,
  },
  {
    _id: '665000000000000000000019',
    name: 'Stainless Steel Bottle',
    description: 'Leak-proof insulated bottle that keeps drinks hot or cold for hours.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 25,
  },
  {
    _id: '665000000000000000000020',
    name: 'Nonstick Fry Pan',
    description: 'Easy-clean nonstick pan with a sturdy handle for everyday cooking.',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 17,
  },
  {
    _id: '665000000000000000000021',
    name: 'Glass Storage Jars',
    description: 'Airtight kitchen jars for grains, snacks, spices, tea, and coffee.',
    price: 749,
    image: 'https://images.unsplash.com/photo-1622480916113-9000ac49b79d?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 24,
  },
  {
    _id: '665000000000000000000005',
    name: 'Classic Sneakers',
    description: 'Lightweight lace-up sneakers designed for casual everyday wear.',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 15,
  },
  {
    _id: '665000000000000000000022',
    name: 'Denim Jacket',
    description: 'Classic denim jacket with a regular fit and versatile everyday styling.',
    price: 2299,
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 11,
  },
  {
    _id: '665000000000000000000023',
    name: 'Cotton T-Shirt',
    description: 'Soft crew-neck cotton t-shirt made for comfortable daily wear.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 34,
  },
  {
    _id: '665000000000000000000024',
    name: 'Analog Wrist Watch',
    description: 'Polished analog watch with a clean dial and adjustable strap.',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 18,
  },
  {
    _id: '665000000000000000000025',
    name: 'Casual Sunglasses',
    description: 'Lightweight sunglasses with UV protection and a timeless frame shape.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 27,
  },
  {
    _id: '665000000000000000000026',
    name: 'Quilted Handbag',
    description: 'Elegant handbag with a structured body, soft lining, and polished metal details.',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 16,
  },
  {
    _id: '665000000000000000000027',
    name: 'Mini Shoulder Bag',
    description: 'Compact shoulder bag for evenings, brunch plans, and lightweight daily carry.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 19,
  },
  {
    _id: '665000000000000000000028',
    name: 'Utility Gym Bag',
    description: 'Light gym bag with a roomy main compartment and separate accessory pocket.',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1564422170194-896b89110ef8?auto=format&fit=crop&w=900&q=80',
    category: 'Bags',
    stock: 17,
  },
  {
    _id: '665000000000000000000029',
    name: 'Accent Lounge Chair',
    description: 'Comfortable accent chair with a soft seat and clean modern profile.',
    price: 4499,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 8,
  },
  {
    _id: '665000000000000000000030',
    name: 'Modern Sofa Throw',
    description: 'Cozy woven throw blanket that adds texture to sofas, beds, and reading spaces.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 18,
  },
  {
    _id: '665000000000000000000031',
    name: 'Decor Table Vase',
    description: 'Minimal table vase for flowers, stems, and simple shelf styling.',
    price: 749,
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
    category: 'Home',
    stock: 21,
  },
  {
    _id: '665000000000000000000032',
    name: 'Smartphone Pro',
    description: 'Slim smartphone with a bright display, fast performance, and reliable camera.',
    price: 18999,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 9,
  },
  {
    _id: '665000000000000000000033',
    name: 'Mechanical Keyboard',
    description: 'Tactile keyboard with responsive keys for productive work and gaming setups.',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 13,
  },
  {
    _id: '665000000000000000000034',
    name: 'Ultrabook Laptop',
    description: 'Portable laptop with a sleek build for classes, office work, and projects.',
    price: 52999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    stock: 7,
  },
  {
    _id: '665000000000000000000035',
    name: 'Kitchen Knife Set',
    description: 'Sharp stainless steel knives for prep work, slicing, chopping, and serving.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 14,
  },
  {
    _id: '665000000000000000000036',
    name: 'Marble Dinner Plate',
    description: 'Elegant dinner plate with a polished finish for everyday meals and hosting.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 28,
  },
  {
    _id: '665000000000000000000037',
    name: 'Manual Coffee Grinder',
    description: 'Compact grinder for fresh coffee grounds at home, work, or while travelling.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=900&q=80',
    category: 'Kitchen',
    stock: 16,
  },
  {
    _id: '665000000000000000000038',
    name: 'Linen Summer Shirt',
    description: 'Breathable button-down shirt with an easy fit for warm weather styling.',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 22,
  },
  {
    _id: '665000000000000000000039',
    name: 'Tailored Casual Blazer',
    description: 'Sharp casual blazer with a clean fit for office looks, events, and smart layering.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 12,
  },
  {
    _id: '665000000000000000000040',
    name: 'Premium Casual Shirt',
    description: 'Crisp casual shirt with soft fabric, neat stitching, and a versatile everyday fit.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    stock: 10,
  },
];

const seedProducts = async () => {
  await Promise.all(sampleProducts.map((product) => (
    Product.updateOne(
      { _id: product._id },
      { $set: product },
      { upsert: true },
    )
  )));
};

// Get all products
const getProducts = async (req, res) => {
  try {
    await seedProducts();
    const products = await Product.find({}).sort({ category: 1, name: 1 });
    res.json(products.length > 0 ? products : sampleProducts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      const sampleProduct = sampleProducts.find((item) => item._id === req.params.id);

      if (sampleProduct) {
        return res.json(sampleProduct);
      }

      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create product (admin)
const createProduct = async (req, res) => {
  const { name, description, price, image, category, stock } = req.body;
  try {
    const product = await Product.create({
      name, description, price, image, category, stock,
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProducts, getProductById, createProduct };
