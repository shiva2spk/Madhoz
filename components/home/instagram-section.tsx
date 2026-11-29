'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    alt: 'Bridal jewellery set',
  },
  {
    src: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    alt: 'Traditional earrings',
  },
  {
    src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
    alt: 'Rose bouquet',
  },
  {
    src: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    alt: 'Gold bangles',
  },
  {
    src: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400',
    alt: 'Pink roses',
  },
  {
    src: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400',
    alt: 'Pearl necklace',
  },
]

export function InstagramSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-4">
            Follow Us on Instagram
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            Get inspired by our latest collections and customer styles
          </p>
          <a
            href="https://instagram.com/madhoartificial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <Instagram size={20} />
            @madhoartificial
          </a>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {galleryImages.map((image, index) => (
            <motion.a
              key={index}
              href="https://instagram.com/madhoartificial"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square rounded-lg overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                <Instagram
                  size={32}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
