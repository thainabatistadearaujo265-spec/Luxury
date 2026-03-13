import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Rolex Cosmograph Daytona',
    description: 'The ultimate luxury chronograph, featuring an Oystersteel case and a black Cerachrom bezel.',
    price: 35000,
    originalPrice: 42000,
    discount: 16,
    category: 'Relógios de luxo',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    stock: 5,
    featured: true
  },
  {
    id: '2',
    name: 'Hermès Birkin 30',
    description: 'The pinnacle of luxury handbags, crafted from exquisite Togo leather in a timeless gold hue.',
    price: 28000,
    originalPrice: 30000,
    discount: 6,
    category: 'Bolsas premium',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    stock: 2,
    featured: true
  },
  {
    id: '3',
    name: 'Chanel No. 5 Parfum',
    description: 'The world\'s most iconic fragrance, a floral bouquet that epitomizes femininity and elegance.',
    price: 450,
    originalPrice: 550,
    discount: 18,
    category: 'Perfumes importados',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    stock: 50,
    featured: true
  },
  {
    id: '4',
    name: 'Cartier Love Bracelet',
    description: 'A symbol of eternal love, crafted in 18K yellow gold with signature screw motifs.',
    price: 7500,
    originalPrice: 8200,
    discount: 8,
    category: 'Joias e acessórios',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    stock: 10,
    featured: true
  },
  {
    id: '5',
    name: 'Gucci Aviator Sunglasses',
    description: 'Classic aviator style with a modern twist, featuring gold-tone frames and gradient lenses.',
    price: 650,
    originalPrice: 850,
    discount: 23,
    category: 'Óculos de luxo',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    stock: 25,
    featured: false
  },
  {
    id: '6',
    name: 'Leica M11 Camera',
    description: 'The legendary rangefinder camera, reimagined for the digital age with a 60MP sensor.',
    price: 8995,
    originalPrice: 9500,
    discount: 5,
    category: 'Tecnologia premium',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    stock: 3,
    featured: true
  }
];

// Generate more products to reach 30
for (let i = 7; i <= 30; i++) {
  const categories = ['Relógios de luxo', 'Bolsas premium', 'Perfumes importados', 'Óculos de luxo', 'Joias e acessórios', 'Tecnologia premium'];
  const category = categories[Math.floor(Math.random() * categories.length)];
  MOCK_PRODUCTS.push({
    id: i.toString(),
    name: `Luxury Item ${i}`,
    description: `This is a premium ${category.toLowerCase()} designed for the most discerning tastes.`,
    price: Math.floor(Math.random() * 10000) + 500,
    originalPrice: Math.floor(Math.random() * 15000) + 1000,
    discount: Math.floor(Math.random() * 30),
    category: category,
    image: `https://picsum.photos/seed/luxury${i}/800/800`,
    rating: 4 + Math.random(),
    stock: Math.floor(Math.random() * 20),
    featured: Math.random() > 0.7
  });
}
