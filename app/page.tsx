import { HeroSection } from '@/components/home/hero-section'
import { CategoriesSection } from '@/components/home/categories-section'
import { ProductGrid } from '@/components/home/product-grid'
import { PromoBanner } from '@/components/home/promo-banner'
import { ReviewsSection } from '@/components/home/reviews-section'
import { InstagramSection } from '@/components/home/instagram-section'
import { WhatsAppCTA } from '@/components/home/whatsapp-cta'
import {
  getBestSellers,
  getTrendingProducts,
  getNewArrivals,
  getProductsBySubcategory,
} from '@/lib/data/products'

export default function HomePage() {
  const bestSellers = getBestSellers().slice(0, 8)
  const trendingProducts = getTrendingProducts().slice(0, 8)
  const newArrivals = getNewArrivals().slice(0, 8)
  const comboPacks = getProductsBySubcategory('combo-packs').slice(0, 4)
  const festivalCollection = getProductsBySubcategory('festival-decoration').slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <CategoriesSection />

      {/* Trending Products */}
      <ProductGrid
        title="Trending Now"
        subtitle="Discover our most popular products loved by thousands of customers"
        products={trendingProducts}
        viewAllLink="/shop?filter=trending"
        viewAllText="View All Trending"
      />

      {/* Promo Banner */}
      <PromoBanner />

      {/* Best Sellers */}
      <ProductGrid
        title="Best Sellers"
        subtitle="Our top-rated products that customers can't stop buying"
        products={bestSellers}
        viewAllLink="/shop?filter=bestseller"
        viewAllText="View All Best Sellers"
      />

      {/* New Arrivals */}
      <div className="bg-secondary/30">
        <ProductGrid
          title="New Arrivals"
          subtitle="Fresh additions to our collection - be the first to own these beauties"
          products={newArrivals}
          viewAllLink="/shop?filter=new"
          viewAllText="View All New Arrivals"
        />
      </div>

      {/* Customer Reviews */}
      <ReviewsSection />

      {/* Instagram Gallery */}
      <InstagramSection />

      {/* WhatsApp Floating CTA */}
      <WhatsAppCTA />
    </>
  )
}
