'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import type { Product } from '@/lib/data/products'
import { cn } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, setCartOpen } =
    useStore()
  const { toast } = useToast()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product)
    setCartOpen(true)
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    })
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast({
        title: 'Removed from wishlist',
        description: `${product.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist(product)
      toast({
        title: 'Added to wishlist',
        description: `${product.name} has been added to your wishlist.`,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/product/${product.slug}`}>
        <div className="relative bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.discount > 0 && (
                <span className="bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded">
                  -{product.discount}%
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-1 rounded">
                  Best Seller
                </span>
              )}
              {product.isNewArrival && (
                <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded">
                  New
                </span>
              )}
            </div>

            {/* Wishlist button */}
            <button
              onClick={handleWishlistToggle}
              className={cn(
                'absolute top-3 right-3 p-2 rounded-full transition-all',
                inWishlist
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background/80 hover:bg-background'
              )}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart size={18} className={cn(inWishlist && 'fill-current')} />
            </button>

            {/* Quick add button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button
                onClick={handleAddToCart}
                className="w-full gap-2"
                size="sm"
              >
                <ShoppingBag size={16} />
                Add to Cart
              </Button>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={cn(
                    i < Math.floor(product.rating)
                      ? 'fill-accent text-accent'
                      : 'text-muted-foreground'
                  )}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">
                ({product.reviews})
              </span>
            </div>

            {/* Title */}
            <h3 className="font-medium text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Stock status */}
            {!product.inStock && (
              <span className="text-xs text-destructive mt-2 block">
                Out of Stock
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

// Skeleton for loading state
export function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-sm animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-20 bg-muted rounded" />
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-2/3 bg-muted rounded" />
        <div className="h-5 w-24 bg-muted rounded" />
      </div>
    </div>
  )
}
