export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice: number
  discount: number
  category: string
  subcategory: string
  images: string[]
  rating: number
  reviews: number
  inStock: boolean
  isBestSeller: boolean
  isTrending: boolean
  isNewArrival: boolean
  tags: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  description: string
  subcategories: { name: string; slug: string }[]
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Artificial Jewellery',
    slug: 'artificial-jewellery',
    image: '/images/categories/jewellery.jpg',
    description: 'Exquisite collection of handcrafted artificial jewellery for every occasion',
    subcategories: [
      { name: 'Earrings', slug: 'earrings' },
      { name: 'Bangles', slug: 'bangles' },
      { name: 'Necklace Sets', slug: 'necklace-sets' },
      { name: 'Bridal Jewellery', slug: 'bridal-jewellery' },
      { name: 'Combo Packs', slug: 'combo-packs' },
    ],
  },
  {
    id: '2',
    name: 'Decorative Flowers',
    slug: 'decorative-flowers',
    image: '/images/categories/flowers.jpg',
    description: 'Beautiful artificial flowers for home decor and special occasions',
    subcategories: [
      { name: 'Rose Bouquets', slug: 'rose-bouquets' },
      { name: 'Garlands', slug: 'garlands' },
      { name: 'Home Decor Flowers', slug: 'home-decor-flowers' },
      { name: 'Festival Decoration', slug: 'festival-decoration' },
    ],
  },
]

export const products: Product[] = [
  // Earrings
  {
    id: '1',
    name: 'Traditional Jhumka Earrings',
    slug: 'traditional-jhumka-earrings',
    description: 'Beautiful gold-plated traditional jhumka earrings with intricate meenakari work. Perfect for weddings, festivals, and special occasions. These handcrafted earrings feature delicate patterns inspired by Rajasthani artistry.',
    price: 599,
    originalPrice: 999,
    discount: 40,
    category: 'artificial-jewellery',
    subcategory: 'earrings',
    images: [
      '/images/products/jhumka-earrings.jpg',
    ],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['wedding', 'traditional', 'gold'],
  },
  {
    id: '2',
    name: 'Pearl Drop Earrings',
    slug: 'pearl-drop-earrings',
    description: 'Elegant pearl drop earrings with a modern twist. These versatile earrings complement both traditional and western outfits beautifully.',
    price: 449,
    originalPrice: 699,
    discount: 36,
    category: 'artificial-jewellery',
    subcategory: 'earrings',
    images: [
      '/images/products/statement-earrings.jpg',
    ],
    rating: 4.8,
    reviews: 89,
    inStock: true,
    isBestSeller: true,
    isTrending: false,
    isNewArrival: true,
    tags: ['pearl', 'elegant', 'party'],
  },
  {
    id: '3',
    name: 'Kundan Chandbali Earrings',
    slug: 'kundan-chandbali-earrings',
    description: 'Stunning kundan chandbali earrings with emerald green stones. A royal addition to your bridal trousseau.',
    price: 899,
    originalPrice: 1499,
    discount: 40,
    category: 'artificial-jewellery',
    subcategory: 'earrings',
    images: [
      '/images/products/statement-earrings.jpg',
    ],
    rating: 4.9,
    reviews: 156,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['kundan', 'bridal', 'premium'],
  },
  // Bangles
  {
    id: '4',
    name: 'Gold Plated Bangle Set',
    slug: 'gold-plated-bangle-set',
    description: 'Set of 6 beautifully crafted gold-plated bangles with intricate design. Perfect for daily wear and special occasions.',
    price: 799,
    originalPrice: 1299,
    discount: 38,
    category: 'artificial-jewellery',
    subcategory: 'bangles',
    images: [
      '/images/products/gold-bangles.jpg',
    ],
    rating: 4.6,
    reviews: 234,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['gold', 'set', 'traditional'],
  },
  {
    id: '5',
    name: 'Meenakari Bangle Set',
    slug: 'meenakari-bangle-set',
    description: 'Colorful meenakari bangles with traditional Rajasthani craftsmanship. Set of 4 bangles in vibrant colors.',
    price: 649,
    originalPrice: 999,
    discount: 35,
    category: 'artificial-jewellery',
    subcategory: 'bangles',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
    ],
    rating: 4.4,
    reviews: 167,
    inStock: true,
    isBestSeller: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['meenakari', 'colorful', 'rajasthani'],
  },
  // Necklace Sets
  {
    id: '6',
    name: 'Kundan Bridal Necklace Set',
    slug: 'kundan-bridal-necklace-set',
    description: 'Magnificent kundan bridal necklace set with matching earrings and maang tikka. A complete bridal jewelry solution.',
    price: 2499,
    originalPrice: 3999,
    discount: 38,
    category: 'artificial-jewellery',
    subcategory: 'necklace-sets',
    images: [
      '/images/products/kundan-bridal-set.jpg',
    ],
    rating: 4.9,
    reviews: 312,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['bridal', 'kundan', 'complete-set'],
  },
  {
    id: '7',
    name: 'Pearl Choker Set',
    slug: 'pearl-choker-set',
    description: 'Elegant pearl choker necklace with matching drop earrings. Perfect for sangeet and cocktail parties.',
    price: 1199,
    originalPrice: 1799,
    discount: 33,
    category: 'artificial-jewellery',
    subcategory: 'necklace-sets',
    images: [
      '/images/products/pearl-choker.jpg',
    ],
    rating: 4.7,
    reviews: 198,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['pearl', 'choker', 'party'],
  },
  {
    id: '8',
    name: 'Temple Jewellery Set',
    slug: 'temple-jewellery-set',
    description: 'Traditional South Indian temple jewellery set with antique gold finish. Includes necklace, earrings, and hair accessories.',
    price: 1899,
    originalPrice: 2999,
    discount: 37,
    category: 'artificial-jewellery',
    subcategory: 'necklace-sets',
    images: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800',
    ],
    rating: 4.8,
    reviews: 267,
    inStock: true,
    isBestSeller: true,
    isTrending: false,
    isNewArrival: false,
    tags: ['temple', 'south-indian', 'antique'],
  },
  // Bridal Jewellery
  {
    id: '9',
    name: 'Complete Bridal Set',
    slug: 'complete-bridal-set',
    description: 'Complete bridal jewellery set including necklace, earrings, maang tikka, nose ring, bangles, and anklets. Everything you need for your special day.',
    price: 4999,
    originalPrice: 7999,
    discount: 37,
    category: 'artificial-jewellery',
    subcategory: 'bridal-jewellery',
    images: [
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
    ],
    rating: 5.0,
    reviews: 89,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['complete', 'bridal', 'wedding'],
  },
  {
    id: '10',
    name: 'Maang Tikka & Earrings Set',
    slug: 'maang-tikka-earrings-set',
    description: 'Exquisite maang tikka with matching kundan earrings. Perfect for bridesmaids and festive occasions.',
    price: 999,
    originalPrice: 1599,
    discount: 37,
    category: 'artificial-jewellery',
    subcategory: 'bridal-jewellery',
    images: [
      '/images/products/maang-tikka.jpg',
    ],
    rating: 4.6,
    reviews: 145,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['maang-tikka', 'kundan', 'bridesmaid'],
  },
  // Combo Packs
  {
    id: '11',
    name: 'Earrings Combo Pack (Set of 5)',
    slug: 'earrings-combo-pack-5',
    description: 'Value pack of 5 trendy earrings designs. Mix of studs, drops, and jhumkas for everyday wear.',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    category: 'artificial-jewellery',
    subcategory: 'combo-packs',
    images: [
      'https://images.unsplash.com/photo-1574070089432-f2a76b268796?w=800',
    ],
    rating: 4.5,
    reviews: 456,
    inStock: true,
    isBestSeller: true,
    isTrending: false,
    isNewArrival: false,
    tags: ['combo', 'value', 'everyday'],
  },
  {
    id: '12',
    name: 'Festival Special Combo',
    slug: 'festival-special-combo',
    description: 'Special festival combo with 2 necklace sets and 3 pairs of earrings. Perfect for Diwali, Navratri, and other celebrations.',
    price: 2499,
    originalPrice: 4499,
    discount: 44,
    category: 'artificial-jewellery',
    subcategory: 'combo-packs',
    images: [
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
    ],
    rating: 4.7,
    reviews: 234,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['festival', 'diwali', 'navratri'],
  },
  // Rose Bouquets
  {
    id: '13',
    name: 'Premium Rose Bouquet (24 Stems)',
    slug: 'premium-rose-bouquet-24',
    description: 'Stunning artificial rose bouquet with 24 premium quality roses. Looks incredibly real and lasts forever.',
    price: 799,
    originalPrice: 1199,
    discount: 33,
    category: 'decorative-flowers',
    subcategory: 'rose-bouquets',
    images: [
      '/images/products/rose-bouquet.jpg',
    ],
    rating: 4.8,
    reviews: 345,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['roses', 'bouquet', 'premium'],
  },
  {
    id: '14',
    name: 'Mixed Color Rose Bundle',
    slug: 'mixed-color-rose-bundle',
    description: 'Beautiful bundle of mixed color roses - red, pink, white, and yellow. Perfect for home decoration.',
    price: 599,
    originalPrice: 899,
    discount: 33,
    category: 'decorative-flowers',
    subcategory: 'rose-bouquets',
    images: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
    ],
    rating: 4.6,
    reviews: 189,
    inStock: true,
    isBestSeller: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['mixed', 'colorful', 'home-decor'],
  },
  // Garlands
  {
    id: '15',
    name: 'Marigold Garland Set (5 Pieces)',
    slug: 'marigold-garland-set-5',
    description: 'Traditional marigold garlands perfect for pooja, weddings, and home decoration. Set of 5 long garlands.',
    price: 449,
    originalPrice: 699,
    discount: 36,
    category: 'decorative-flowers',
    subcategory: 'garlands',
    images: [
      'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800',
    ],
    rating: 4.7,
    reviews: 567,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['marigold', 'pooja', 'traditional'],
  },
  {
    id: '16',
    name: 'Jasmine String Lights Garland',
    slug: 'jasmine-string-lights-garland',
    description: 'Delicate jasmine flower garland with integrated LED lights. Creates a magical ambiance for any occasion.',
    price: 699,
    originalPrice: 999,
    discount: 30,
    category: 'decorative-flowers',
    subcategory: 'garlands',
    images: [
      'https://images.unsplash.com/photo-1464820453369-31d2c0b651af?w=800',
    ],
    rating: 4.9,
    reviews: 234,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['jasmine', 'lights', 'ambiance'],
  },
  // Home Decor Flowers
  {
    id: '17',
    name: 'Orchid Arrangement',
    slug: 'orchid-arrangement',
    description: 'Elegant artificial orchid arrangement in a ceramic pot. Perfect centerpiece for living room or office.',
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    category: 'decorative-flowers',
    subcategory: 'home-decor-flowers',
    images: [
      '/images/products/white-orchid.jpg',
    ],
    rating: 4.8,
    reviews: 178,
    inStock: true,
    isBestSeller: true,
    isTrending: false,
    isNewArrival: false,
    tags: ['orchid', 'centerpiece', 'elegant'],
  },
  {
    id: '18',
    name: 'Sunflower Wall Hanging',
    slug: 'sunflower-wall-hanging',
    description: 'Bright and cheerful sunflower wall hanging arrangement. Adds warmth and color to any wall.',
    price: 549,
    originalPrice: 799,
    discount: 31,
    category: 'decorative-flowers',
    subcategory: 'home-decor-flowers',
    images: [
      'https://images.unsplash.com/photo-1551731409-43eb3e517a1a?w=800',
    ],
    rating: 4.5,
    reviews: 123,
    inStock: true,
    isBestSeller: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['sunflower', 'wall', 'cheerful'],
  },
  // Festival Decoration
  {
    id: '19',
    name: 'Diwali Decoration Kit',
    slug: 'diwali-decoration-kit',
    description: 'Complete Diwali decoration kit with marigold torans, rangoli flowers, and decorative diyas. Everything for a festive home.',
    price: 1499,
    originalPrice: 2299,
    discount: 35,
    category: 'decorative-flowers',
    subcategory: 'festival-decoration',
    images: [
      'https://images.unsplash.com/photo-1575643250482-c3c30f89e2e7?w=800',
    ],
    rating: 4.9,
    reviews: 456,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['diwali', 'complete-kit', 'festive'],
  },
  {
    id: '20',
    name: 'Wedding Car Decoration Set',
    slug: 'wedding-car-decoration-set',
    description: 'Beautiful wedding car decoration set with roses, ribbons, and heart-shaped arrangements. Make your wedding car picture-perfect.',
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    category: 'decorative-flowers',
    subcategory: 'festival-decoration',
    images: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
    ],
    rating: 4.7,
    reviews: 89,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['wedding', 'car', 'romantic'],
  },
  // Additional products
  {
    id: '21',
    name: 'Peacock Feather Earrings',
    slug: 'peacock-feather-earrings',
    description: 'Unique peacock feather design earrings with enamel work. A statement piece for ethnic wear.',
    price: 349,
    originalPrice: 549,
    discount: 36,
    category: 'artificial-jewellery',
    subcategory: 'earrings',
    images: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800',
    ],
    rating: 4.4,
    reviews: 78,
    inStock: true,
    isBestSeller: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['peacock', 'ethnic', 'enamel'],
  },
  {
    id: '22',
    name: 'Lotus Flower Vase Arrangement',
    slug: 'lotus-flower-vase-arrangement',
    description: 'Serene lotus flower arrangement in a premium glass vase. Brings peace and tranquility to your space.',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    category: 'decorative-flowers',
    subcategory: 'home-decor-flowers',
    images: [
      'https://images.unsplash.com/photo-1499778620627-e2a56c6eb94f?w=800',
    ],
    rating: 4.6,
    reviews: 145,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['lotus', 'peaceful', 'premium'],
  },
  {
    id: '23',
    name: 'Oxidized Silver Necklace',
    slug: 'oxidized-silver-necklace',
    description: 'Trendy oxidized silver necklace with tribal motifs. Perfect for college and casual outings.',
    price: 499,
    originalPrice: 799,
    discount: 38,
    category: 'artificial-jewellery',
    subcategory: 'necklace-sets',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
    ],
    rating: 4.3,
    reviews: 267,
    inStock: true,
    isBestSeller: true,
    isTrending: false,
    isNewArrival: false,
    tags: ['oxidized', 'tribal', 'casual'],
  },
  {
    id: '24',
    name: 'Navratri Garba Jewellery Set',
    slug: 'navratri-garba-jewellery-set',
    description: 'Colorful and vibrant jewellery set perfect for Navratri garba nights. Includes necklace, earrings, and bangles.',
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    category: 'artificial-jewellery',
    subcategory: 'combo-packs',
    images: [
      'https://images.unsplash.com/photo-1611625618313-68b87aaa0626?w=800',
    ],
    rating: 4.8,
    reviews: 189,
    inStock: true,
    isBestSeller: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['navratri', 'garba', 'colorful'],
  },
]

export const reviews = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    comment: 'Absolutely love the quality! The jhumkas look exactly like real gold. Got so many compliments at the wedding.',
    product: 'Traditional Jhumka Earrings',
    date: '2 days ago',
  },
  {
    id: '2',
    name: 'Anita Patel',
    location: 'Ahmedabad',
    rating: 5,
    comment: 'Fast delivery and beautiful packaging. The bridal set was perfect for my sister\'s wedding. Highly recommend!',
    product: 'Complete Bridal Set',
    date: '1 week ago',
  },
  {
    id: '3',
    name: 'Meera Reddy',
    location: 'Hyderabad',
    rating: 4,
    comment: 'The artificial flowers look so real! My guests couldn\'t believe they weren\'t fresh flowers. Amazing quality.',
    product: 'Premium Rose Bouquet',
    date: '2 weeks ago',
  },
  {
    id: '4',
    name: 'Kavitha Nair',
    location: 'Kerala',
    rating: 5,
    comment: 'Best online jewellery store! Have ordered multiple times and always satisfied with the quality and service.',
    product: 'Pearl Choker Set',
    date: '3 weeks ago',
  },
  {
    id: '5',
    name: 'Sunita Gupta',
    location: 'Delhi',
    rating: 5,
    comment: 'The Diwali decoration kit made my home look absolutely stunning. Worth every rupee spent!',
    product: 'Diwali Decoration Kit',
    date: '1 month ago',
  },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductsBySubcategory(subcategory: string): Product[] {
  return products.filter((p) => p.subcategory === subcategory)
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller)
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.isTrending)
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNewArrival)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(lowercaseQuery))
  )
}

export function filterProducts(
  productList: Product[],
  filters: {
    minPrice?: number
    maxPrice?: number
    category?: string
    subcategory?: string
    inStock?: boolean
  }
): Product[] {
  return productList.filter((p) => {
    if (filters.minPrice && p.price < filters.minPrice) return false
    if (filters.maxPrice && p.price > filters.maxPrice) return false
    if (filters.category && p.category !== filters.category) return false
    if (filters.subcategory && p.subcategory !== filters.subcategory) return false
    if (filters.inStock !== undefined && p.inStock !== filters.inStock) return false
    return true
  })
}

export function sortProducts(
  productList: Product[],
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'discount'
): Product[] {
  const sorted = [...productList]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'newest':
      return sorted.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0))
    case 'discount':
      return sorted.sort((a, b) => b.discount - a.discount)
    default:
      return sorted
  }
}
