export type ProductCategory =
  | 'All'
  | 'Evening Gowns'
  | 'Cocktail & Midi'
  | 'Daywear'
  | 'Festive Couture'
  | 'Accessories'
  | 'Bespoke Atelier';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Custom' | 'One Size';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  compareAtPrice?: number;
  image?: string;
  imageAlt: string;
  isAtelierCard?: boolean;
  tagline: string;
  description: string;
  fabric: string;
  care: string;
  fitNote: string;
  availability: 'In Stock' | 'Limited Run' | 'Made to Measure';
  sizes: SizeOption[];
  colors: ProductColor[];
  details: string[];
  featuredRank: number;
  isNew: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  image?: string;
  isAtelierCard?: boolean;
  size: SizeOption;
  color: string;
  quantity: number;
}

export type PaymentMethod = 'card' | 'cod';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
  paymentMethod: PaymentMethod;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: CustomerDetails;
  status: 'Confirmed — Preparing Shipment';
}
