import { Product } from '../types';

export interface BannerSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  tag: string;
  actionText: string;
  categoryTarget?: string;
  genderTarget?: string;
}

export const HERO_BANNERS: BannerSlide[] = [
  {
    id: 'banner-summer-stars',
    image: '/assets/aistudio/3_29629b49.jpg',
    title: 'Summer Style for Little Stars',
    subtitle: 'Fresh cotton sets, playful prints & everyday comfort',
    tag: 'Buy 2 Get 1 FREE',
    actionText: 'Shop Summer Collection',
    categoryTarget: 'sets'
  },
  {
    id: 'banner-cozy-coords',
    image: '/assets/aistudio/1_7486cf64.jpg',
    title: 'Cozy Co-ords, Big Smiles',
    subtitle: 'Soft sets made for playtime, outings & all-day comfort',
    tag: 'Best Sellers',
    actionText: 'Shop Co-ords',
    categoryTarget: 'sets'
  },
  {
    id: 'banner-boys-arrivals',
    image: '/assets/aistudio/2_5d8b4948.jpg',
    title: 'New Arrivals for Boys',
    subtitle: 'Cute, comfy & camera-ready outfits for every day',
    tag: 'Starting at ₹179',
    actionText: 'Explore Boys Collection',
    genderTarget: 'boys'
  }
];

export const BRAND_LOGO = '/assets/aistudio/kidzzone-logo_2585fb97.png';
export const STORY_IMAGE = '/src/assets/images/story_kids_gentle_cotton_1798279289426.jpg';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'riva-kid-07',
    name: 'Camera-Ready Daily Graphic Cotton Tee',
    category: 'tees',
    categoryLabel: 'Boys & Kids Tees',
    gender: 'boys',
    ageGroup: '2-4Y',
    price: 179,
    originalPrice: 249,
    discountPercent: 28,
    image: '/src/assets/images/hero_kids_clothing_1798279289030.jpg',
    rating: 4.8,
    reviewsCount: 230,
    description: 'Camera-ready breathable everyday graphic tee made with 100% bio-washed combed cotton. Super soft on young skin, non-fading cheerful prints.',
    fabric: '100% Bio-Washed Combed Cotton (180 GSM)',
    fit: 'Regular comfy fit with stretchable rib collar',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Sky Blue', hex: '#60a5fa' },
      { name: 'Sun Yellow', hex: '#fde047' },
      { name: 'Olive Green', hex: '#65a30d' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 40,
    features: [
      'Starting at just ₹179 for everyday rotation',
      'Non-toxic skin-friendly pigment print',
      'Reinforced shoulder tape',
      'Zero shrinkage guarantee'
    ],
    careInstructions: 'Machine wash cold. Turn inside out before washing.'
  },
  {
    id: 'riva-kid-01',
    name: 'Organic Ribbed Cotton Baby Romper',
    category: 'rompers',
    categoryLabel: 'Baby Rompers',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 349,
    originalPrice: 499,
    discountPercent: 30,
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
    price: 449,
    originalPrice: 599,
    discountPercent: 25,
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
    price: 599,
    originalPrice: 799,
    discountPercent: 25,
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
    price: 549,
    originalPrice: 749,
    discountPercent: 27,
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
    name: 'Cozy Co-ords 2-Piece Playtime Set',
    category: 'sets',
    categoryLabel: 'Co-ords & Play Sets',
    gender: 'boys',
    ageGroup: '4-8Y',
    price: 499,
    originalPrice: 699,
    discountPercent: 29,
    image: '/src/assets/images/hero_kids_clothing_1798279289030.jpg',
    rating: 4.8,
    reviewsCount: 220,
    description: 'The ultimate daily play co-ord set. A relaxed crewneck sweatshirt matched with comfy elastic-drawstring joggers designed for running, jumping, and playtime smiles.',
    fabric: '100% Ring-Spun Organic Cotton (240 GSM Soft Terry)',
    fit: 'Active relaxed fit with non-binding waistband',
    sizes: ['2T', '3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Olive Green Co-ord', hex: '#485542' },
      { name: 'Sunset Terracotta', hex: '#c05c3d' },
      { name: 'Heather Gray', hex: '#9ca3af' }
    ],
    isNew: false,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 35,
    features: [
      'Featured in Cozy Co-ords collection',
      'Ultra-soft encased elastic waistband with functional tie cord',
      'Deep side pockets for outdoor treasures',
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
    price: 499,
    originalPrice: 649,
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
  },
  {
    id: 'riva-kid-08',
    name: 'Printed Cotton Shirt & Shorts Set',
    category: 'sets',
    categoryLabel: 'Shirt & Shorts',
    gender: 'boys',
    ageGroup: '2-4Y',
    price: 299,
    originalPrice: 599,
    discountPercent: 50,
    image: '/src/assets/images/product_kids_linen_dress_1798279286485.jpg',
    rating: 4.8,
    reviewsCount: 142,
    description: 'Breezy half-sleeve cotton shirt paired with soft elastic shorts, tailored for sunny playtime and family outings.',
    fabric: '100% Breathable Poplin Cotton',
    fit: 'Relaxed summer fit with soft waistband',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y'],
    colors: [
      { name: 'Cream Leaf', hex: '#fef3c7' },
      { name: 'Sky Blue', hex: '#93c5fd' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 28,
    features: [
      'Skin-friendly natural cotton weave',
      'Easy button-down front placket',
      'Soft encased elastic shorts waistband'
    ],
    careInstructions: 'Machine wash cold with gentle detergent.'
  },
  {
    id: 'riva-kid-09',
    name: 'Soft Cloud Zip-Up Baby Sleepsuit',
    category: 'rompers',
    categoryLabel: 'Baby Rompers',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 399,
    originalPrice: 549,
    discountPercent: 27,
    image: '/src/assets/images/product_kids_cotton_romper_1798279287584.jpg',
    rating: 4.9,
    reviewsCount: 119,
    description: 'Full-length stretch cotton sleepsuit designed for cozy naps and fuss-free nighttime diaper changes.',
    fabric: '100% Organic Interlock Cotton',
    fit: 'Snug safe sleep fit with foldover mittens',
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M'],
    colors: [
      { name: 'Oatmeal', hex: '#f5f0e8' },
      { name: 'Dusty Peach', hex: '#fed7aa' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 22,
    features: [
      'Concealed zipper chin guard',
      'Tagless printed neck care label',
      'Foldover scratch mittens'
    ],
    careInstructions: 'Machine wash warm. Tumble dry low.'
  },
  {
    id: 'riva-kid-10',
    name: 'Playground Utility Cargo Dungarees',
    category: 'overalls',
    categoryLabel: 'Denim Dungarees',
    gender: 'boys',
    ageGroup: '4-8Y',
    price: 549,
    originalPrice: 799,
    discountPercent: 31,
    image: '/src/assets/images/product_kids_denim_overalls_1798279286493.jpg',
    rating: 4.7,
    reviewsCount: 83,
    description: 'Durable yet ultra-soft washed twill dungarees built with extra knee reinforcement and spacious pockets.',
    fabric: '98% Combed Cotton Twill, 2% Elastane',
    fit: 'Comfort straight leg with adjustable straps',
    sizes: ['3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Indigo Wash', hex: '#475569' },
      { name: 'Sand Khaki', hex: '#d6d3d1' }
    ],
    isNew: false,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 17,
    features: [
      'Adjustable metal clasps for growing kids',
      'Side snap openings for quick dressing',
      'Pre-washed for buttery softness'
    ],
    careInstructions: 'Machine wash cold inside-out.'
  },
  {
    id: 'riva-kid-11',
    name: 'Hand-Loom Cotton Knit Cardigan',
    category: 'knitwear',
    categoryLabel: 'Knit Sweaters',
    gender: 'unisex',
    ageGroup: '2-4Y',
    price: 499,
    originalPrice: 699,
    discountPercent: 29,
    image: '/src/assets/images/product_kids_knit_cardigan_1798279289459.jpg',
    rating: 4.8,
    reviewsCount: 76,
    description: 'Lightweight textured cotton knit ideal for breezy evenings, AC rooms, and festive layering.',
    fabric: '100% Combed Cotton Knit',
    fit: 'Relaxed layering silhouette',
    sizes: ['12-18M', '2T', '3T', '4T'],
    colors: [
      { name: 'Warm Cream', hex: '#fdfbf7' },
      { name: 'Sage Mist', hex: '#94a395' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 15,
    features: [
      'Natural coconut buttons',
      'Zero-itch breathable yarn',
      'Shape-retaining ribbed cuffs'
    ],
    careInstructions: 'Gentle cold wash. Dry flat.'
  },
  {
    id: 'riva-kid-12',
    name: 'Everyday Alphabet Cotton Tee & Short',
    category: 'sets',
    categoryLabel: 'Shirt & Shorts',
    gender: 'unisex',
    ageGroup: '2-4Y',
    price: 249,
    originalPrice: 499,
    discountPercent: 50,
    image: '/src/assets/images/hero_kids_clothing_1798279289030.jpg',
    rating: 4.9,
    reviewsCount: 164,
    description: 'Cheerful printed cotton shirt teamed with comfy denim-look soft shorts for everyday wear.',
    fabric: '100% Bio-Washed Soft Cotton',
    fit: 'Easy movement everyday fit',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y'],
    colors: [
      { name: 'Butter Cream', hex: '#fef9c3' },
      { name: 'Mint Aqua', hex: '#a7f3d0' }
    ],
    isNew: true,
    isBestSeller: true,
    isSale: true,
    inStock: true,
    stockCount: 32,
    features: [
      'Non-fading water-based prints',
      'Soft stretch waist shorts',
      'Breathable all-day summer comfort'
    ],
    careInstructions: 'Machine wash cold.'
  },
  {
    id: 'riva-kid-13',
    name: 'Blossom Flutter Sleeve Cotton Frock',
    category: 'dresses',
    categoryLabel: 'Girls Dresses',
    gender: 'girls',
    ageGroup: '2-4Y',
    price: 429,
    originalPrice: 599,
    discountPercent: 28,
    image: '/src/assets/images/product_kids_linen_dress_1798279286485.jpg',
    rating: 4.8,
    reviewsCount: 95,
    description: 'Sweet flutter-sleeve summer frock crafted from feather-light combed cotton with smooth interior seams.',
    fabric: '100% Soft Combed Cotton',
    fit: 'Twirl-friendly A-line cut',
    sizes: ['12-18M', '2T', '3T', '4T', '5-6Y'],
    colors: [
      { name: 'Honey Yellow', hex: '#fde047' },
      { name: 'Soft Pink', hex: '#fbcfe8' }
    ],
    isNew: false,
    isBestSeller: false,
    isSale: true,
    inStock: true,
    stockCount: 18,
    features: [
      'Smooth cotton lining',
      'Easy back button closure',
      'Lightweight summer fabric'
    ],
    careInstructions: 'Gentle machine wash cold.'
  },
  {
    id: 'riva-kid-14',
    name: 'Little Bear Sweatshirt & Jogger Set',
    category: 'sets',
    categoryLabel: 'Co-ords & Play Sets',
    gender: 'boys',
    ageGroup: '4-8Y',
    price: 479,
    originalPrice: 699,
    discountPercent: 31,
    image: '/src/assets/images/story_kids_gentle_cotton_1798279289426.jpg',
    rating: 4.9,
    reviewsCount: 108,
    description: 'Matched beige pullover and relaxed jogger pants spun in breathable loop-back French terry.',
    fabric: '100% Organic Cotton Terry',
    fit: 'Cozy relaxed athletic fit',
    sizes: ['2T', '3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Beige Sand', hex: '#e7e5e4' },
      { name: 'Cocoa Brown', hex: '#a8a29e' }
    ],
    isNew: true,
    isBestSeller: false,
    isSale: true,
    inStock: true,
    stockCount: 25,
    features: [
      'Soft ribbed ankle cuffs',
      'Side pockets for small treasures',
      'Gentle on sensitive skin'
    ],
    careInstructions: 'Machine wash cold with like colors.'
  },
  {
    id: 'riva-kid-15',
    name: 'Striped Organic Henley Play Tee',
    category: 'tees',
    categoryLabel: 'Boys & Kids Tees',
    gender: 'boys',
    ageGroup: '4-8Y',
    price: 199,
    originalPrice: 299,
    discountPercent: 33,
    image: '/src/assets/images/product_kids_cotton_romper_1798279287584.jpg',
    rating: 4.7,
    reviewsCount: 67,
    description: 'Soft yarn-dyed henley t-shirt with wooden buttons, perfect to pair with denim or cotton shorts.',
    fabric: '100% Organic Jersey Cotton',
    fit: 'Classic relaxed everyday fit',
    sizes: ['2T', '3T', '4T', '5-6Y', '7-8Y'],
    colors: [
      { name: 'Terracotta Stripe', hex: '#c2410c' },
      { name: 'Stone Grey', hex: '#78716c' }
    ],
    isNew: false,
    isBestSeller: false,
    isSale: true,
    inStock: true,
    stockCount: 30,
    features: [
      'Breathable everyday knit',
      'Reinforced neckline stays flat',
      'Pre-shrunk fabric'
    ],
    careInstructions: 'Machine wash cold.'
  },
  {
    id: 'riva-kid-16',
    name: 'Cozy Heirloom Knitted Baby Sweater',
    category: 'knitwear',
    categoryLabel: 'Knit Sweaters',
    gender: 'unisex',
    ageGroup: '0-24M',
    price: 529,
    originalPrice: 749,
    discountPercent: 29,
    image: '/src/assets/images/product_kids_knit_cardigan_1798279289459.jpg',
    rating: 4.9,
    reviewsCount: 54,
    description: 'Chunky soft knit pullover designed to keep babies warm without overheating during chilly mornings.',
    fabric: '100% Combed Hypoallergenic Cotton',
    fit: 'Roomy comfort fit for layering',
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Sage Leaf', hex: '#7b9578' },
      { name: 'Oat Milk', hex: '#f5f0e8' }
    ],
    isNew: true,
    isBestSeller: false,
    isSale: true,
    inStock: true,
    stockCount: 12,
    features: [
      'Soft ribbed crew collar',
      'Easy stretch shoulder opening',
      'Washable without pilling'
    ],
    careInstructions: 'Gentle wash cold. Lay flat to dry.'
  }
];

export const AUTO_BUNDLE_OFFERS = [
  {
    id: 'buy-3-get-2',
    title: 'Buy 3 Get 2 Free',
    rule: 'Select 5 items · 2 lowest-priced items FREE',
    buyQty: 3,
    freeQty: 2
  },
  {
    id: 'buy-2-get-1',
    title: 'Buy 2 Get 1 Free',
    rule: 'Select 3 items · 1 lowest-priced item FREE',
    buyQty: 2,
    freeQty: 1
  },
  {
    id: 'buy-5-get-3',
    title: 'Buy 5 Get 3 Free',
    rule: 'Select 8 items · 3 lowest-priced items FREE',
    buyQty: 5,
    freeQty: 3
  }
];

export const STORE_PROMOS: Array<{
  code: string;
  discountPercent?: number;
  buyQty?: number;
  freeQty?: number;
  minOrder?: number;
  freeShipping?: boolean;
  description: string;
}> = [
  { code: 'RIVAKIDS', discountPercent: 20, description: 'Flat 20% off all kids & baby clothing' },
  { code: 'MOMFIRST', discountPercent: 15, description: 'Extra 15% off for new parents' },
  { code: 'FREESHIP', freeShipping: true, description: 'Free Express Priority Shipping' }
];

export function calculateAutoBundleDiscount(
  items: Array<{ product: { price: number }; quantity: number }>
): {
  discountAmount: number;
  freeItemsCount: number;
  autoOfferLabel: string | null;
  bundleHint: string | null;
} {
  const unitPrices: number[] = [];
  for (const item of items) {
    for (let i = 0; i < item.quantity; i++) {
      unitPrices.push(item.product.price);
    }
  }
  unitPrices.sort((a, b) => a - b);
  const totalQty = unitPrices.length;

  if (totalQty === 0) {
    return {
      discountAmount: 0,
      freeItemsCount: 0,
      autoOfferLabel: null,
      bundleHint: 'Add 3 items to unlock Buy 2 Get 1 FREE automatically!'
    };
  }

  // Compute maximum free items by combining Buy 5 Get 3 (8), Buy 3 Get 2 (5), Buy 2 Get 1 (3)
  let remaining = totalQty;
  const groups5 = Math.floor(remaining / 8);
  remaining -= groups5 * 8;
  const groups3 = Math.floor(remaining / 5);
  remaining -= groups3 * 5;
  const groups2 = Math.floor(remaining / 3);
  remaining -= groups2 * 3;

  const freeItemsCount = groups5 * 3 + groups3 * 2 + groups2 * 1;
  const discountAmount = unitPrices.slice(0, freeItemsCount).reduce((sum, price) => sum + price, 0);

  let autoOfferLabel: string | null = null;
  if (groups5 > 0) {
    autoOfferLabel = 'Buy 5 Get 3 Free';
  } else if (groups3 > 0) {
    autoOfferLabel = 'Buy 3 Get 2 Free';
  } else if (groups2 > 0) {
    autoOfferLabel = 'Buy 2 Get 1 Free';
  }

  let bundleHint: string | null = null;
  if (totalQty < 3) {
    const need = 3 - totalQty;
    bundleHint = `Add ${need} more item${need === 1 ? '' : 's'} to get 1 FREE (Buy 2 Get 1 Free)`;
  } else if (totalQty < 5) {
    const need = 5 - totalQty;
    bundleHint = `1 FREE unlocked! Add ${need} more for Buy 3 Get 2 Free`;
  } else if (totalQty < 8) {
    const need = 8 - totalQty;
    bundleHint = `2 FREE unlocked! Add ${need} more for Buy 5 Get 3 Free`;
  } else {
    bundleHint = `${freeItemsCount} item${freeItemsCount === 1 ? '' : 's'} FREE auto-applied!`;
  }

  return { discountAmount, freeItemsCount, autoOfferLabel, bundleHint };
}

export function calculatePromoDiscount(
  items: Array<{ product: { price: number }; quantity: number }>,
  subtotal: number,
  appliedPromo: string | null
): {
  discountAmount: number;
  isFreeShippingCode: boolean;
  bundleHint: string | null;
  autoOfferLabel: string | null;
  freeItemsCount: number;
} {
  const autoBundle = calculateAutoBundleDiscount(items);

  if (!appliedPromo) {
    return {
      discountAmount: autoBundle.discountAmount,
      isFreeShippingCode: false,
      bundleHint: autoBundle.bundleHint,
      autoOfferLabel: autoBundle.autoOfferLabel,
      freeItemsCount: autoBundle.freeItemsCount
    };
  }

  const promo = STORE_PROMOS.find((p) => p.code.toUpperCase() === appliedPromo.toUpperCase());
  if (!promo) {
    return {
      discountAmount: autoBundle.discountAmount,
      isFreeShippingCode: false,
      bundleHint: autoBundle.bundleHint,
      autoOfferLabel: autoBundle.autoOfferLabel,
      freeItemsCount: autoBundle.freeItemsCount
    };
  }

  const promoDiscount = promo.discountPercent ? (subtotal * promo.discountPercent) / 100 : 0;
  // Apply whichever gives the customer the bigger discount automatically
  if (autoBundle.discountAmount >= promoDiscount) {
    return {
      discountAmount: autoBundle.discountAmount,
      isFreeShippingCode: Boolean(promo.freeShipping),
      bundleHint: autoBundle.bundleHint,
      autoOfferLabel: autoBundle.autoOfferLabel,
      freeItemsCount: autoBundle.freeItemsCount
    };
  }

  return {
    discountAmount: promoDiscount,
    isFreeShippingCode: Boolean(promo.freeShipping),
    bundleHint: autoBundle.bundleHint,
    autoOfferLabel: null,
    freeItemsCount: 0
  };
}

export const REVIEWS_HIGHLIGHTS = [
  {
    id: 'rev-k1',
    author: 'Priya Sharma',
    location: 'Mumbai, MH',
    productName: 'Printed Cotton Shirt & Shorts Set',
    rating: 5,
    title: 'Super soft & comfy for my 4-year-old!',
    content: 'Most store clothes feel stiff in summer, but this cotton set from Kidzzone is super breathable and soft on kids skin. My son wants to wear it every day.',
    verified: true,
    date: '2 days ago'
  },
  {
    id: 'rev-k2',
    author: 'Sneha Verma',
    location: 'Jaipur, RJ',
    productName: 'Playground Utility Cargo Dungarees',
    rating: 5,
    title: 'Best kids dungarees for playtime',
    content: 'My 5-year-old boy plays outside all evening. The soft cotton twill and reinforced knees hold up great even after many washes, and the straps adjust as he grows.',
    verified: true,
    date: '5 days ago'
  },
  {
    id: 'rev-k3',
    author: 'Ananya Patel',
    location: 'Ahmedabad, GJ',
    productName: 'Sunlit Tiered Linen Summer Dress',
    rating: 5,
    title: 'The cutest twirl dress for kids',
    content: 'Ordered for my daughter’s 3rd birthday. The honey mustard color looks lovely in photos, the fabric stays cool in the heat, and it kept its shape after washing!',
    verified: true,
    date: '1 week ago'
  }
];
