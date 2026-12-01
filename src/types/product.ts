export interface ProductVariant {
  name: string;
  colorHex: string;
  image?: string;
  tagline?: string;
  description?: string;
  ingredients?: string[];
  notes?: string;
}

export interface Product {
  id: number;
  name: string;
  category: 'Parfum' | 'Baju' | 'Celana' | 'Sepatu';
  price: number;
  originalPrice?: number;
  rating: number;
  stock: number;
  isNew?: boolean;
  emoji: string;
  image?: string;
  accentBg: string;
  colors: string[];
  variants?: ProductVariant[];
  sizes: string[];
  description: string;
  ingredients?: string[];
  specs: string[];
}

export interface CartItemType {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}