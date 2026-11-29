import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { categories, getProductsByCategory } from '@/lib/data/products'
import { ProductCard } from '@/components/product/product-card'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return {
    title: category.name,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    notFound()
  }

  const categoryProducts = getProductsByCategory(slug)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <nav className="flex items-center gap-2 text-sm text-white/80 mb-4">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-white">{category.name}</span>
            </nav>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-2">
              {category.name}
            </h1>
            <p className="text-white/80 max-w-2xl">{category.description}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Subcategories */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-6">
            Shop by Subcategory
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {category.subcategories.map((sub) => (
              <Link
                key={sub.slug}
                href={`/shop?category=${sub.slug}`}
                className="group relative bg-card rounded-xl overflow-hidden p-6 text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="font-medium group-hover:text-primary transition-colors">
                  {sub.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold">All Products</h2>
            <p className="text-muted-foreground text-sm">
              {categoryProducts.length} products
            </p>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {categoryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-12">
              No products found in this category.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
