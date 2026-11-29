'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/lib/data/products'

export function CategoriesSection() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections of artificial jewellery and decorative
            flowers for every occasion
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative block rounded-2xl overflow-hidden aspect-[4/3]"
              >
                {/* Background Image */}
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end text-white">
                  <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-4 max-w-xs">
                    {category.description}
                  </p>

                  {/* Subcategories */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {category.subcategories.slice(0, 4).map((sub) => (
                      <span
                        key={sub.slug}
                        className="text-xs bg-white/20 px-2 py-1 rounded-full"
                      >
                        {sub.name}
                      </span>
                    ))}
                    {category.subcategories.length > 4 && (
                      <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                        +{category.subcategories.length - 4} more
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                    Explore Collection
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
