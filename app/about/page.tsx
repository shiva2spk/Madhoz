import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Users, Award, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Madho Artificial - Your trusted destination for premium artificial jewellery and decorative flowers since 2015.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-6">
              About Madho Artificial
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Since 2015, we have been crafting beautiful artificial jewellery and
              decorative flowers that bring elegance and joy to every occasion.
              Our passion for quality and design has made us a trusted name in
              thousands of homes across India.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800"
                alt="Our craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Madho Artificial was born from a simple vision: to make beautiful
                  jewellery and decorative items accessible to everyone. What started
                  as a small family business in Delhi has grown into a beloved brand
                  serving customers across India.
                </p>
                <p>
                  Our founder, inspired by the rich heritage of Indian craftsmanship,
                  set out to create pieces that capture the essence of traditional
                  designs while being affordable and long-lasting.
                </p>
                <p>
                  Today, we work with skilled artisans who pour their heart into every
                  piece, ensuring that each item you receive is nothing short of
                  perfect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Crafted with Love',
                description:
                  'Every piece is made with attention to detail and a passion for beauty.',
              },
              {
                icon: Users,
                title: 'Customer First',
                description:
                  'Your satisfaction is our priority. We go above and beyond to serve you.',
              },
              {
                icon: Award,
                title: 'Quality Assured',
                description:
                  'We use only the finest materials to ensure durability and elegance.',
              },
              {
                icon: Leaf,
                title: 'Sustainable',
                description:
                  'Our artificial products are eco-friendly and built to last for years.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Discover our collection of handcrafted jewellery and flowers that will
            add beauty to your special moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/shop">Shop Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
