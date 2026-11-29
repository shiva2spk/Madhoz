'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard, ProductCardSkeleton } from '@/components/product/product-card'
import type { Product } from '@/lib/data/products'

interface ProductGridProps {
  title: string
  subtitle?: string
  products: Product[]
  viewAllLink?: string
  viewAllText?: string
  isLoading?: boolean
}

export function ProductGrid({
  title,
  subtitle,
  products,
  viewAllLink,
  viewAllText = 'View All',
  isLoading = false,
}: ProductGridProps) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-2">{title}</h2>
            {subtitle && (
              <p className="text-muted-foreground max-w-xl">{subtitle}</p>
            )}
          </div>
          {viewAllLink && (
            <Button variant="outline" asChild className="gap-2 shrink-0">
              <Link href={viewAllLink}>
                {viewAllText}
                <ArrowRight size={16} />
              </Link>
            </Button>
          )}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
        </div>
      </div>
    </section>
  )
}
