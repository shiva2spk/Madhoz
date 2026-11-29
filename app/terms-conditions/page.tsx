import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for using Madho Artificial website and services.',
}

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl font-bold mb-2">Terms & Conditions</h1>
          <p className="text-muted-foreground">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Madho Artificial. By accessing our website and making purchases, you agree to be bound by these Terms and Conditions.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">1. General Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By using this website, you confirm that you are at least 18 years old or are using it under the supervision of a parent or guardian. You agree to provide accurate and complete information during registration and checkout.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">2. Products and Pricing</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes.</li>
              <li>Product images are for illustration purposes. Actual products may vary slightly in color due to photography lighting and screen settings.</li>
              <li>We reserve the right to modify prices without prior notice.</li>
              <li>Product availability is subject to change.</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">3. Orders and Payment</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>An order is confirmed only after successful payment or confirmation of Cash on Delivery.</li>
              <li>We reserve the right to refuse or cancel any order at our discretion.</li>
              <li>Payment information is processed securely through Razorpay.</li>
              <li>For COD orders, payment must be made at the time of delivery.</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">4. Shipping and Delivery</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>We ship across India through trusted courier partners.</li>
              <li>Delivery times are estimates and may vary based on location and circumstances beyond our control.</li>
              <li>Risk of loss and title for products passes to you upon delivery.</li>
              <li>Free shipping is available on orders above ₹999.</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">5. Returns and Refunds</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Returns are accepted within 7 days of delivery for unused products in original packaging.</li>
              <li>Customized or personalized items cannot be returned.</li>
              <li>Refunds will be processed within 5-7 business days after receiving the returned product.</li>
              <li>Shipping costs for returns are the responsibility of the customer unless the product is defective.</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">6. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              All content on this website, including images, text, logos, and designs, is the property of Madho Artificial and is protected by copyright laws. You may not use, reproduce, or distribute any content without our written permission.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              Madho Artificial shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or products. Our liability is limited to the purchase price of the products.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">8. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Delhi.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">9. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on the website. Your continued use of the website constitutes acceptance of the modified terms.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">10. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions about these Terms and Conditions, please contact us:
            </p>
            <ul className="list-none text-muted-foreground space-y-1 mt-4">
              <li>Email: info@madhoartificial.com</li>
              <li>Phone: +91 7839107737</li>
              <li>Address: 123 Jewellery Market, Chandni Chowk, Delhi - 110006</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
