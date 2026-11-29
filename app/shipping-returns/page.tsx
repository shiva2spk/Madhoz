"use client"

import { motion } from "framer-motion"
import { Truck, RotateCcw, Clock, Shield, Package, MapPin } from "lucide-react"

export default function ShippingReturnsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Shipping & Returns
            </h1>
            <p className="text-muted-foreground text-lg">
              We want you to love your purchase. Here&apos;s everything you need to know about shipping and returns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders above ₹999 across India" },
              { icon: Clock, title: "Fast Delivery", desc: "3-7 business days delivery" },
              { icon: Shield, title: "Secure Packaging", desc: "Products packed with care" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Shipping Details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Package className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-serif font-bold text-foreground">Shipping Information</h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Domestic Shipping (India)</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Standard Delivery: 5-7 business days - ₹49</li>
                    <li>• Express Delivery: 3-5 business days - ₹99</li>
                    <li>• Free shipping on orders above ₹999</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">International Shipping</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Available to select countries</li>
                    <li>• Delivery: 10-15 business days</li>
                    <li>• Shipping charges calculated at checkout</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Order Tracking</h4>
                  <p className="text-sm">
                    Once your order is shipped, you&apos;ll receive a tracking number via SMS and email. 
                    Track your order anytime on our website or through the courier partner&apos;s website.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Returns Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <RotateCcw className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-serif font-bold text-foreground">Returns & Exchange</h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Return Policy</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• 7-day easy return policy</li>
                    <li>• Products must be unused and in original packaging</li>
                    <li>• Tags must be intact</li>
                    <li>• Return shipping is free for defective items</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Exchange Policy</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Exchange available within 7 days</li>
                    <li>• Subject to product availability</li>
                    <li>• Size exchange available for applicable products</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-foreground mb-2">Refund Process</h4>
                  <p className="text-sm">
                    Refunds are processed within 5-7 business days after we receive the returned item. 
                    Amount will be credited to your original payment method.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Serviceable Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Serviceable Areas</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              We deliver across all major cities and towns in India including:
            </p>
            <div className="flex flex-wrap gap-2">
              {["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Surat", "Indore", "Nagpur", "Patna"].map((city) => (
                <span key={city} className="px-3 py-1 text-sm bg-background rounded-full border border-border">
                  {city}
                </span>
              ))}
              <span className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-full">
                + 1000 more cities
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
