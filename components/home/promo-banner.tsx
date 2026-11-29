'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Gift, Percent } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PromoBanner() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 bg-primary-foreground/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Gift size={16} />
              Festival Special Offer
            </span>
            <h2 className="font-serif text-3xl lg:text-5xl font-bold mb-4">
              Combo Packs at
              <br />
              Unbeatable Prices
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-6 max-w-lg">
              Get complete jewellery sets for weddings, festivals, and special
              occasions. Save up to 50% on our exclusive combo packs!
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="secondary"
                size="lg"
                asChild
                className="gap-2"
              >
                <Link href="/shop?category=combo-packs">
                  Shop Combo Packs
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/shop?filter=festival">Festival Collection</Link>
              </Button>
            </div>

            {/* Discount badges */}
            <div className="flex gap-4 mt-8">
              <div className="bg-primary-foreground/10 rounded-lg p-3 text-center">
                <Percent size={24} className="mx-auto mb-1" />
                <p className="text-2xl font-bold">50%</p>
                <p className="text-xs text-primary-foreground/80">Max Discount</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">₹299</p>
                <p className="text-xs text-primary-foreground/80">Starting From</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold">FREE</p>
                <p className="text-xs text-primary-foreground/80">Shipping</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800"
                alt="Festival collection jewellery"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating offer card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-64 bg-card text-card-foreground p-4 rounded-xl shadow-xl"
            >
              <p className="text-sm font-semibold mb-1">Use Code: MADHO10</p>
              <p className="text-xs text-muted-foreground">
                Get extra 10% off on your first order!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
