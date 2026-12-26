import { Product } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_kids_clothing_1798279289030.jpg';
export const STORY_IMAGE = '/src/assets/images/story_kids_gentle_cotton_1798279289426.jpg';
export const BRAND_LOGO = '/assets/aistudio/android-chrome-192x192_201a84c3.png';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'riva-kid-01',
    name: 'Organic Ribbed Cotton Baby Romper',
    category: 'rompers',
    categoryLabel: 'Baby Rompers',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 26,
    originalPrice: 34,
    discountPercent: 24,
    image: '/src/assets/images/product_kids_cotton_romper_1798279287584.jpg',
    rating: 4.9,
    reviewsCount: 168,
    description: 'Ultra-gentle one-piece jumpsuit crafted from stretchy 100% GOTS certified ribbed organic cotton. Features natural coconut wood buttons, scratch-free foldover cuffs, and nickel-free bottom snaps for fast diaper changes.',
    fabric: '100% GOTS Organic Ribbed Cotton (210 GSM)',
    fit: 'Relaxed comfy fit with room for cloth diapers',
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Warm Terracotta', hex: '#b45309' },
      { name: 'Oatmeal Milk', hex: '#f5f0e8' },
      { name: 'Soft Sage', hex: '#94a395' },
      { name: 'Dusty Rose', hex: '#d4a59a' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 24,
    features: [
      '100% GOTS certified organic & hypoallergenic',
      'Nickel-free snaps along inner leg for effortless diaper changes',
      'Tagless neck label eliminates scratching on baby skin',
      'Pre-shrunk and safe for tumble drying'
    ],
    careInstructions: 'Machine wash warm with baby-safe detergent. Tumble dry low or air dry in shade.'
  },
  {
    id: 'riva-kid-02',
    name: 'Sunlit Tiered Linen Summer Dress',
    category: 'dresses',
    categoryLabel: 'Girls Dresses',
    gender: 'girls',
    ageGroup: '2-4Y',
    price: 32,
    originalPrice: 42,
    discountPercent: 24,
    image: '/src/assets/images/product_kids_linen_dress_1798279286485.jpg',
    rating: 4.8,
    reviewsCount: 112,
    description: 'An airy, flutter-tier dress tailored from breathable French flax and combed cotton. The gentle loose drape keeps little girls cool during sunny park afternoons and family celebrations.',
    fabric: '60% Normandy Flax Linen, 40% Organic Cotton',
    fit: 'Loose tiered A-line cut for twirling and active play',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y'],
    colors: [
      { name: 'Honey Mustard', hex: '#eab308' },
      { name: 'Pastel Blush', hex: '#fbcfe8' },
      { name: 'Pure White Linen', hex: '#fafaf9' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 16,
    features: [
      'Natural coconut button back placket',
      'Soft gathers that do not pinch sensitive waistbands',
      'Breathable moisture-wicking natural linen weave',
      'Reinforced hems for playground longevity'
    ],
    careInstructions: 'Machine wash cold on gentle. Hang dry or tumble dry low. Low iron if desired.'
  },
  {
    id: 'riva-kid-03',
    name: 'Toddler Vintage Wash Selvedge Overalls',
    category: 'overalls',
    categoryLabel: 'Denim Dungarees',
    gender: 'unisex',
    ageGroup: '2-4Y',
    price: 38,
    originalPrice: 50,
    discountPercent: 24,
    image: '/src/assets/images/product_kids_denim_overalls_1798279286493.jpg',
    rating: 4.9,
    reviewsCount: 145,
    description: 'Heritage-inspired denim overalls made from buttery-soft 9.5oz ring-spun cotton twill that has been stone-washed for zero stiffness. Features adjustable brass buckle straps that grow with your toddler.',
    fabric: '99% Soft Cotton Twill, 1% Spandex (9.5 oz Comfort Stretch)',
    fit: 'Roomy relaxed leg with rollable cuff for growth spurts',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y'],
    colors: [
      { name: 'Classic Sky Wash', hex: '#5b82a6' },
      { name: 'Raw Natural Ecru', hex: '#f0ece1' }
    ],
    isNew: false,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 19,
    features: [
      'Two-position adjustable brass shoulder clasps',
      'Deep front kangaroo chest pocket for treasures & toys',
      'Double-layer reinforced knees for crawling & playground tumbling',
      'Side waist button snaps for effortless dressing'
    ],
    careInstructions: 'Machine wash cold inside-out. Tumble dry normal. Colors improve with wash wear.'
  },
  {
    id: 'riva-kid-04',
    name: 'Sage Moss Chunky Cable Cardigan',
    category: 'knitwear',
    categoryLabel: 'Knit Sweaters',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 36,
    originalPrice: 48,
    discountPercent: 25,
    image: '/src/assets/images/product_kids_knit_cardigan_1798279289459.jpg',
    rating: 4.9,
    reviewsCount: 94,
    description: 'A cozy heirloom cable-knit cardigan spun from cloud-soft combed cotton yarn. Zero scratchy wool fibers, making it completely hypoallergenic against sensitive newborn skin.',
    fabric: '100% Combed Breathable Cotton Knit (Zero Itch Guaranteed)',
    fit: 'Cozy relaxed fit with stretchable cuffs',
    sizes: ['3-6M', '6-12M', '12-18M', '2T', '3T'],
    colors: [
      { name: 'Sage Leaf', hex: '#7b9578' },
      { name: 'Warm Cream', hex: '#fdfbf7' },
      { name: 'Caramel Toffee', hex: '#b77943' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 11,
    features: [
      'Hand-carved real coconut wood buttons',
      'Seamless flat-stitched armholes to prevent underarm chafing',
      'Snag-resistant twisted yarn knit construction',
      'Machine washable on gentle cycle without shrinking'
    ],
    careInstructions: 'Machine wash delicate cold in a mesh wash bag. Lay flat on towel to dry.'
  },
  {
    id: 'riva-kid-05',
    name: 'Playtime Cloud Cotton Tee & Shorts Set',
    category: 'sets',
    categoryLabel: 'Play Sets & Basics',
    gender: 'boys',
    ageGroup: '4-8Y',
    price: 28,
    originalPrice: 36,
    discountPercent: 22,
    image: '/src/assets/images/hero_kids_clothing_1798279289030.jpg',
    rating: 4.8,
    reviewsCount: 220,
    description: 'The ultimate daily play combo. A relaxed crewneck tee matched with comfy elastic-drawstring french terry shorts designed for running, jumping, and tree climbing.',
    fabric: '100% Ring-Spun Organic Cotton (220 GSM Jersey & Terry)',
    fit: 'Active relaxed fit with non-binding waistband',
    sizes: ['2T', '3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Forest & Khaki', hex: '#485542' },
      { name: 'Sunset Terracotta', hex: '#c05c3d' },
      { name: 'Heather Gray', hex: '#9ca3af' }
    ],
    isNew: false,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 35,
    features: [
      'Ultra-soft encased elastic waistband with functional tie cord',
      'Deep side pockets for outdoor rock and pebble treasures',
      'Stretchy ribbed collar that holds shape over countless laundry loads',
      'Non-toxic plant-based reactive dyes'
    ],
    careInstructions: 'Machine wash warm with like colors. Tumble dry medium.'
  },
  {
    id: 'riva-kid-06',
    name: 'Four-Layer Muslin Sleep & Play Bundle',
    category: 'rompers',
    categoryLabel: 'Muslin Sleepwear',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 34,
    originalPrice: 44,
    discountPercent: 23,
    image: '/src/assets/images/story_kids_gentle_cotton_1798279289426.jpg',
    rating: 5.0,
    reviewsCount: 88,
    description: 'Pre-washed four-layer crinkle cotton muslin that provides optimum thermoregulation during baby sleep and naptime. Packaged with an artisan natural beechwood teething rattle.',
    fabric: '100% Certified Organic Crinkle Cotton Muslin',
    fit: 'Roomy sleep sack & play silhouette',
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M'],
    colors: [
      { name: 'Natural Crinkle White', hex: '#f7f6f2' },
      { name: 'Muted Honey', hex: '#dfb775' }
    ],
    isNew: true,
    isBestSeller: false,
    isSale: true,
    inStock: true,
    stockCount: 14,
    features: [
      'Two-way YKK inverted safety zipper with protective chin tab',
      'Breathable open-weave cotton prevents nighttime overheating',
      'Included organic beechwood rattle with food-grade oil finish',
      'Grows softer and fluffier with every laundry cycle'
    ],
    careInstructions: 'Machine wash warm. Tumble dry low to restore natural crinkle texture.'
  }
];

export const STORE_PROMOS = [
  { code: 'RIVAKIDS', discountPercent: 20, description: 'Flat 20% off all kids & baby clothing' },
  { code: 'KIDS25', discountPercent: 25, minOrder: 80, description: '25% off nursery & kid orders over $80' },
  { code: 'MOMFIRST', discountPercent: 15, description: 'Extra 15% off for new parents' },
  { code: 'FREESHIP', freeShipping: true, description: 'Free Express Priority Shipping' }
];

export const REVIEWS_HIGHLIGHTS = [
  {
    id: 'rev-k1',
    author: 'Priya Sharma',
    location: 'Mumbai, MH',
    productName: 'Organic Ribbed Baby Romper',
    rating: 5,
    title: 'Zero rashes on my 4-month-old baby girl!',
    content: 'My daughter has sensitive eczema-prone skin. Most store clothes cause neck redness, but this ribbed organic cotton from riva Kids is like a second skin. The diaper snaps make 3 AM changes so easy.',
    verified: true,
    date: '2 days ago'
  },
  {
    id: 'rev-k2',
    author: 'Sarah Jenkins',
    location: 'Denver, CO',
    productName: 'Toddler Vintage Wash Selvedge Overalls',
    rating: 5,
    title: 'Indestructible playground overalls',
    content: 'My 3-year-old boy lives on gravel and grass slides. The reinforced knees on these overalls haven’t torn or thinned out at all. Plus the adjustable shoulder straps mean he will wear this for another year.',
    verified: true,
    date: '5 days ago'
  },
  {
    id: 'rev-k3',
    author: 'Ananya Patel',
    location: 'Ahmedabad, GJ',
    productName: 'Sunlit Tiered Linen Summer Dress',
    rating: 5,
    title: 'The cutest twirl dress ever',
    content: 'Ordered for my niece’s 2nd birthday. The honey mustard color is gorgeous in outdoor photos. The pure linen is so breezy in the summer heat and washed without losing shape!',
    verified: true,
    date: '1 week ago'
  }
];
