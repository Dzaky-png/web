export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Organic' | 'Reusable' | 'Packaging';
  image: string;
  badge: string;
  description: string;
}

export type Page = 'home' | 'products' | 'about';
