'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { useToast } from '@/hooks/use-toast'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart, setCartOpen } = useStore()
  const { toast } = useToast()

  const handleAddToCart = (product: (typeof wishlist)[0]['product']) => {
    addToCart(product)
    removeFromWishlist(product.id)
    setCartOpen(true)
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    })
  }

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <Heart size={80} className="text-muted-foreground mb-6" />
        <h1 className="font-serif text-2xl lg:text-3xl font-bold mb-2">
          Your wishlist is empty
        </h1>
        <p className="text-muted-foreground mb-6 text-center">
          Save items you love by clicking the heart icon on products.
        </p>
        <Button asChild>
          <Link href="/shop">Explore Products</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-secondary/50 py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-3xl font-bold">My Wishlist</h1>
          <p className="text-muted-foreground">
            {wishlist.length} item{wishlist.length > 1 ? 's' : ''} saved
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {wishlist.map((item, index) => (
            <motion.div
              key={item.product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-xl overflow-hidden shadow-sm group"
            >
              {/* Image */}
              <Link
                href={`/product/${item.product.slug}`}
                className="relative aspect-square block overflow-hidden"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.product.discount > 0 && (
                  <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded">
                    -{item.product.discount}%
                  </span>
                )}
              </Link>

              {/* Content */}
              <div className="p-4">
                <Link
                  href={`/product/${item.product.slug}`}
                  className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors"
                >
                  {item.product.name}
                </Link>

                <div className="flex items-center gap-2 mt-2">
                  <span className="font-semibold">
                    ₹{item.product.price.toLocaleString('en-IN')}
                  </span>
                  {item.product.originalPrice > item.product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{item.product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => handleAddToCart(item.product)}
                    disabled={!item.product.inStock}
                  >
                    <ShoppingBag size={14} />
                    <span className="hidden sm:inline">Add to Cart</span>
                    <span className="sm:hidden">Add</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      removeFromWishlist(item.product.id)
                      toast({
                        title: 'Removed from wishlist',
                        description: `${item.product.name} has been removed.`,
                      })
                    }}
                    className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
