import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Madho Artificial - How we collect, use, and protect your information.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              At Madho Artificial, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed">We collect information you provide directly to us, such as:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Personal information (name, email, phone number, address)</li>
              <li>Payment information (processed securely through Razorpay)</li>
              <li>Order history and preferences</li>
              <li>Communication records when you contact us</li>
              <li>Device and browser information</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed">We use the information we collect to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations and shipping updates</li>
              <li>Respond to your questions and concerns</li>
              <li>Improve our products and services</li>
              <li>Send promotional communications (with your consent)</li>
              <li>Prevent fraud and enhance security</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Information Sharing</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Service providers who assist in our operations (payment processors, shipping partners)</li>
              <li>When required by law or to protect our rights</li>
              <li>With your explicit consent</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate security measures to protect your personal information. All payment transactions are encrypted using SSL technology and processed through Razorpay, a PCI-DSS compliant payment gateway.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser preferences.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed">You have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions about this Privacy Policy, please contact us:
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
