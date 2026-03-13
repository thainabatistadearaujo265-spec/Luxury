import { Product } from './types';

const CATEGORY_IMAGES: Record<string, string[]> = {
  'Relógios de luxo': [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1508685096489-7aac296839c8?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800'
  ],
  'Bolsas premium': [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1566150905458-1bf1fd113961?auto=format&fit=crop&q=80&w=800'
  ],
  'Perfumes importados': [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1512568433527-44091f42303d?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800'
  ],
  'Óculos de luxo': [
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1511499767390-903390e6fbc4?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=800'
  ],
  'Joias e acessórios': [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=800'
  ],
  'Tecnologia premium': [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800'
  ]
};

const PRODUCT_NAMES: Record<string, string[]> = {
  'Relógios de luxo': ['Patek Philippe Nautilus', 'Audemars Piguet Royal Oak', 'Vacheron Constantin Overseas', 'Omega Speedmaster', 'Hublot Big Bang'],
  'Bolsas premium': ['Louis Vuitton Neverfull', 'Prada Galleria', 'Dior Lady Dior', 'Fendi Peekaboo', 'Saint Laurent LouLou'],
  'Perfumes importados': ['Creed Aventus', 'Tom Ford Lost Cherry', 'Maison Francis Kurkdjian Baccarat Rouge 540', 'Dior Sauvage Elixir', 'Yves Saint Laurent Libre'],
  'Óculos de luxo': ['Ray-Ban Wayfarer Gold', 'Persol 714 Series', 'Tom Ford FT0248', 'Prada PR 01VS', 'Oliver Peoples Gregory Peck'],
  'Joias e acessórios': ['Tiffany T Smile Pendant', 'Bulgari B.zero1 Ring', 'Van Cleef & Arpels Alhambra', 'Chopard Happy Hearts', 'Graff Diamond Earrings'],
  'Tecnologia premium': ['Bang & Olufsen Beoplay H95', 'Devialet Phantom I', 'Master & Dynamic MW75', 'Apple Watch Hermès', 'Caviar iPhone 15 Pro Gold']
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Rolex Cosmograph Daytona',
    description: 'O cronógrafo de luxo definitivo, com caixa em Oystersteel e luneta Cerachrom preta.',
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
    description: 'O auge das bolsas de luxo, confeccionada em couro Togo requintado em um tom dourado atemporal.',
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
    description: 'A fragrância mais icônica do mundo, um buquê floral que resume feminilidade e elegância.',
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
    description: 'Um símbolo do amor eterno, confeccionado em ouro amarelo 18K com motivos de parafusos exclusivos.',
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
    description: 'Estilo aviador clássico com um toque moderno, apresentando armações douradas e lentes degradê.',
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
    description: 'A lendária câmera rangefinder, reinventada para a era digital com um sensor de 60MP.',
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

// Generate more products to reach 30 with better images
const categories = Object.keys(CATEGORY_IMAGES);
for (let i = 7; i <= 30; i++) {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const categoryImages = CATEGORY_IMAGES[category];
  const categoryNames = PRODUCT_NAMES[category];
  
  const randomImage = categoryImages[Math.floor(Math.random() * categoryImages.length)];
  const randomName = categoryNames[Math.floor(Math.random() * categoryNames.length)];

  MOCK_PRODUCTS.push({
    id: i.toString(),
    name: `${randomName} Edition ${i}`,
    description: `Uma peça exclusiva da nossa coleção de ${category.toLowerCase()}, selecionada para os gostos mais refinados do mundo.`,
    price: Math.floor(Math.random() * 15000) + 1000,
    originalPrice: Math.floor(Math.random() * 20000) + 2000,
    discount: Math.floor(Math.random() * 25) + 5,
    category: category,
    image: randomImage,
    rating: 4.2 + (Math.random() * 0.8),
    stock: Math.floor(Math.random() * 15) + 1,
    featured: Math.random() > 0.8
  });
}
