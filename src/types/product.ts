export interface Product {
  id: number;
  name: string;
  category: 'Parfum' | 'Baju' | 'Celana' | 'Sepatu';
  price: number;
  originalPrice?: number;
  stock: number;
  isNew?: boolean;
  isTopPick?: boolean;
  tagLabel?: string;
  emoji: string;
  surfaceTint: string;
  colors: string[];
  sizes: string[];
  description: string;
  specs: string[];
}

export interface CartItemType {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}