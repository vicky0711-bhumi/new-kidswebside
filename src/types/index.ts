export interface Product {
  id: string;
  name: string;
  category: 'rompers' | 'dresses' | 'overalls' | 'knitwear' | 'tees' | 'sets';
  categoryLabel: string;
  gender: 'boys' | 'girls' | 'unisex';
  ageGroup: '0-24M' | '2-4Y' | '4-8Y' | 'all';
  price: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  secondaryImage?: string;
  rating: number;
  reviewsCount: number;
  description: string;
  fabric: string;
  fit: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
  inStock: boolean;
  stockCount: number;
  features: string[];
  careInstructions: string;
}

export interface CartItem {
  id: string; // `${productId}-${size}-${color}`
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  paymentMethod: 'cod' | 'card' | 'upi';
  orderNotes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  customer: OrderCustomer;
  status: 'Confirmed' | 'Preparing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  estimatedDelivery: string;
}
