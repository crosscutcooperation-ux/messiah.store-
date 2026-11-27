// ─────────────────────────────────────────────
//  Messiah Store · Product Catalogue
// ─────────────────────────────────────────────
//  rp  = retail price (₹)
//  wp  = wholesale price (₹)
//  max = max units per order for retailers
// ─────────────────────────────────────────────

export const PRODUCTS = {
  dairy: [
    {
      id: 'da1', cat: 'dairy',
      name: 'Full Cream Milk',
      image: '/images/market/milk.jpg',
      unit: 'per litre',          rp: 62,   wp: 46,   min: 500,
      origin: 'Gujarat Farms',
      desc:  'Rich, creamy full-fat milk from grass-fed cows. Pasteurised & homogenised for freshness.',
      tags:  ['Fresh','Daily','Pasteurised'],
    },
    {
      id: 'da2', cat: 'dairy',
      name: 'Fresh Paneer',
      image: '/images/products/paneer.jpg',
      unit: 'per kg',             rp: 380,  wp: 285,  min: 100,
      origin: 'Punjab Dairies',
      desc:  'Soft, creamy cottage cheese made fresh daily. Perfect for curries, grills and snacks.',
      tags:  ['Fresh','High Protein','Daily'],
    },
    {
      id: 'da3', cat: 'dairy',
      name: 'Amul-Style Butter',
      image: '/images/products/butter.jpg',
      unit: 'per 500 g',          rp: 280,  wp: 210,  min: 200,
      origin: 'Maharashtra Creamery',
      desc:  'Salted table butter churned from fresh cream. Golden, smooth, and spreadable.',
      tags:  ['Salted','Pasteurised'],
    },
    {
      id: 'da4', cat: 'dairy',
      name: 'Fresh Set Curd',
      image: '/images/products/curd.jpg',
      unit: 'per kg',             rp: 90,   wp: 67,   min: 300,
      origin: 'Local Farms',
      desc:  'Thick, probiotic-rich dahi set at room temperature. No preservatives, no additives.',
      tags:  ['Probiotic','Fresh','Daily'],
    },
    {
      id: 'da5', cat: 'dairy',
      name: 'Mozzarella Block',
      image: '/images/products/mozzarella.jpg',
      unit: 'per kg',             rp: 550,  wp: 412,  min: 50,
      origin: 'Goa Creamery',
      desc:  'Mild, stretchy mozzarella made from buffalo milk. Ideal for pizzas and sandwiches.',
      tags:  ['Italian Style','Buffalo Milk'],
    },
  ],

  meats: [
    {
      id: 'me1', cat: 'meats',
      name: 'Desi Chicken',
      image: '/images/market/chicken.jpg',
      unit: 'per kg',             rp: 280,  wp: 210,  min: 200,
      origin: 'Andhra Poultry',
      desc:  'healthy, skinless chicken . High-protein, low-fat — the gym staple.',
      tags:  ['Halal','Boneless','Fresh'],
    },
    {
      id: 'me2', cat: 'meats',
      name: 'Mutton meat',
      image: '/images/products/mutton.jpg',
      unit: 'per kg',             rp: 750,  wp: 562,  min: 100,
      origin: 'Rajasthan Pastures',
      desc:  'Tender, bone-in mutton from pasture-raised goats. Ideal for slow curries.',
      tags:  ['Halal','Bone-in','Premium'],
    },
    {
      id: 'me3', cat: 'meats',
      name: 'Duck meat',
      image: '/images/products/duck-meat.jpg',
      unit: 'per kg',             rp: 220,  wp: 165,  min: 200,
      origin: 'Stright from the nearest farm',
      desc:  'Fresh duck meat with rich flavour and tender texture. Great for roasting, braising, and Asian-style stir-fries.',
      tags:  ['Fresh','Rich Flavour','Premium'],
    },
    {
      id: 'me4', cat: 'meats',
      name: 'Rabit meat',
      image: '/images/products/rabbit-meat.jpg',
      unit: 'per kg',             rp: 680,  wp: 510,  min: 100,
      origin: 'Kerala fields',
      desc:  'Tender rabbit meat with a mild, delicate flavour. Ideal for stews, grills, and gourmet curries.',
      tags:  ['Lean','Premium','Delicate'],
    },
    {
      id: 'me5', cat: 'meats',
      name: 'Desi Eggs',
      image: '/images/products/desi-eggs.jpg',
      unit: 'per dozen',          rp: 95,   wp: 72,   min: 500,
      origin: 'Nearest Farms',
      desc:  'Free-range eggs with rich golden yolks. Laid fresh daily, never refrigerated pre-purchase.',
      tags:  ['Free-range','Fresh','Daily'],
    },
    {
     id: 'me6', cat: 'meats',
     name: 'Duck eggs',
      image:  '/images/products/duck-eggs.jpg',
      unit: 'per dozen',          rp: 150,  wp: 112,  min: 200,
      origin: 'Local duck open rang feilds',
      desc:  'Rich, creamy duck eggs with larger yolks. Ideal for baking, custards, and gourmet dishes.',
      tags:  ['Rich','Creamy','Premium'], 
    }
  ],

  rice: [
    {
      id: 'ri1', cat: 'rice',
      name: 'Basmati Rice',
      image: '/images/market/basmati.jpg',
      unit: 'per kg',             rp: 120,  wp: 88,   min: 1000,
      origin: 'Dehradun, Uttarakhand',
      desc:  'Long-grain, aromatic basmati aged 2 years for maximum fragrance. Every grain separate.',
      tags:  ['Aged','Long Grain','GI Tagged'],
    },
    {
      id: 'ri2', cat: 'rice',
      name: 'Brown Rice',
      image: '/images/products/brown-rice.jpg',
      unit: 'per kg',             rp: 95,   wp: 71,   min: 1000,
      origin: 'Punjab',
      desc:  'Whole-grain brown rice with bran intact. High fibre, low GI — the nutritionist pick.',
      tags:  ['Whole Grain','High Fibre','Healthy'],
    },
    {
      id: 'ri3', cat: 'rice',
      name: 'Jasmine Rice',
      image: '/images/products/jasmine-rice.jpg',
      unit: 'per kg',             rp: 110,  wp: 82,   min: 1000,
      origin: 'Assam',
      desc:  'Fragrant jasmine-scented rice with a slightly sticky texture. Great with Thai dishes.',
      tags:  ['Aromatic','Sticky','Imported Style'],
    },
    {
      id: 'ri4', cat: 'rice',
      name: 'Sona Masoori',
      image: '/images/products/sona-masoori.jpg',
      unit: 'per kg',             rp: 85,   wp: 63,   min: 1000,
      origin: 'Andhra Pradesh',
      desc:  'Lightweight, low-starch medium-grain rice. South India\'s everyday favourite.',
      tags:  ['Low Starch','Everyday','GI Tagged'],
    },
    {
      id: 'ri5', cat: 'rice',
      name: 'Parboiled Rice',
      image: '/images/products/parboiled-rice.jpg',
      unit: 'per kg',             rp: 78,   wp: 58,   min: 1000,
      origin: 'Tamil Nadu',
      desc:  'Steam-processed rice that retains more nutrients than white rice. Non-sticky when cooked.',
      tags:  ['Nutritious','Non-sticky','Daily'],
    },
  ],



  spices: [
    {
      id: 'sp1', cat: 'spices',
      name: 'Turmeric Powder',
      unit: 'per kg',             rp: 220,  wp: 165,  min: 200,
      origin: 'Erode, Tamil Nadu',
      desc:  'High-curcumin turmeric (5%+) from the "Yellow City" of India. Deep colour, earthy aroma.',
      image: '/images/market/turmeric.jpg',
      tags:  ['High Curcumin','GI Tagged','Organic'],
    },
    {
      id: 'sp2', cat: 'spices',
      name: 'Cumin Seeds',
      image: '/images/products/cumin.jpg',
      unit: 'per kg',             rp: 380,  wp: 285,  min: 200,
      origin: 'Rajkot, Gujarat',
      desc:  'Whole jeera seeds with intense, warm aroma. Essential for tempering every Indian dish.',
      tags:  ['Whole','Aromatic'],
    },
    {
      id: 'sp3', cat: 'spices',
      name: 'Red Chili Powder',
      image: '/images/products/red-chili.jpg',
      unit: 'per kg',             rp: 290,  wp: 218,  min: 200,
      origin: 'Guntur, Andhra Pradesh',
      desc:  'Fiery, bright-red chili powder from Guntur — the hottest chili belt in India.',
      tags:  ['Hot','Bright Red','GI Tagged'],
    },
    {
      id: 'sp4', cat: 'spices',
      name: 'Garam Masala Blend',
      image: '/images/products/garam-masala.jpg',
      unit: 'per kg',             rp: 450,  wp: 338,  min: 100,
      origin: 'Blended in Delhi',
      desc:  'House-blend of 12 spices: cardamom, cloves, cinnamon, pepper, and more. No fillers.',
      tags:  ['Blend','No Fillers','Aromatic'],
    },
    {
      id: 'sp5', cat: 'spices',
      name: 'Coriander Powder',
      image: '/images/products/coriander.jpg',
      unit: 'per kg',             rp: 180,  wp: 135,  min: 200,
      origin: 'Kota, Rajasthan',
      desc:  'Stone-ground from whole dhania seeds. Mild, citrusy — the base of every masala.',
      tags:  ['Stone Ground','Mild'],
    },
  ],
};

export const ALL_PRODUCTS = Object.values(PRODUCTS).flat();

export const getProductById = (id) =>
  ALL_PRODUCTS.find((p) => p.id === id) || null;

export const getProductsByCategory = (catId) =>
  PRODUCTS[catId] || [];
