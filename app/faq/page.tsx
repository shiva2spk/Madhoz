import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about Madho Artificial products, orders, shipping, and returns.',
}

const faqCategories = [
  {
    title: 'Orders & Payment',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major payment methods including Credit/Debit Cards, UPI, Net Banking, Wallets (Paytm, PhonePe, etc.) through Razorpay. We also offer Cash on Delivery (COD) for your convenience.',
      },
      {
        q: 'How can I track my order?',
        a: 'Once your order is shipped, you will receive a tracking number via SMS and email. You can use this number to track your order on the courier partner\'s website.',
      },
      {
        q: 'Can I cancel or modify my order?',
        a: 'You can cancel or modify your order within 2 hours of placing it by contacting us on WhatsApp (+91 7839107737). After the order is processed or shipped, cancellation may not be possible.',
      },
      {
        q: 'Is it safe to pay online?',
        a: 'Absolutely! All payments are processed through Razorpay, which uses 256-bit encryption and is PCI-DSS compliant. Your payment information is completely secure.',
      },
    ],
  },
  {
    title: 'Shipping & Delivery',
    questions: [
      {
        q: 'What are the shipping charges?',
        a: 'Shipping is FREE on all orders above ₹999. For orders below ₹999, a flat shipping fee of ₹99 applies.',
      },
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery takes 5-7 business days across India. Metro cities usually receive orders within 3-5 business days.',
      },
      {
        q: 'Do you deliver internationally?',
        a: 'Currently, we only deliver within India. We are working on expanding our services internationally. Please contact us for special requests.',
      },
      {
        q: 'What if my package is damaged during delivery?',
        a: 'If your package arrives damaged, please take photos and contact us immediately on WhatsApp. We will arrange for a replacement at no extra cost.',
      },
    ],
  },
  {
    title: 'Returns & Refunds',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 7 days of delivery if the product is unused and in original packaging. Please note that customized or personalized items cannot be returned.',
      },
      {
        q: 'How do I initiate a return?',
        a: 'To initiate a return, contact us on WhatsApp with your order ID and reason for return. Our team will guide you through the process.',
      },
      {
        q: 'When will I receive my refund?',
        a: 'Once we receive and inspect the returned item, refunds are processed within 5-7 business days. The amount will be credited to your original payment method.',
      },
      {
        q: 'Can I exchange a product instead of returning?',
        a: 'Yes! We offer exchanges for different sizes or colors of the same product, subject to availability. Contact us to arrange an exchange.',
      },
    ],
  },
  {
    title: 'Products & Care',
    questions: [
      {
        q: 'Are your jewellery pieces real gold?',
        a: 'Our jewellery is premium quality artificial/imitation jewellery. We use high-quality gold, silver, and rose gold plating on alloy metal bases. They look and feel like real jewellery but at a fraction of the cost.',
      },
      {
        q: 'How do I care for my artificial jewellery?',
        a: 'Store your jewellery in a dry place, away from moisture. Avoid contact with perfumes, creams, and water. Clean gently with a soft cloth. Remove jewellery before bathing or swimming.',
      },
      {
        q: 'Are the artificial flowers washable?',
        a: 'Our artificial flowers can be gently dusted with a soft brush or cloth. Some items can be cleaned with a damp cloth. Avoid submerging them in water.',
      },
      {
        q: 'How long do artificial flowers last?',
        a: 'With proper care, our artificial flowers can last for years without fading or deteriorating. Keep them away from direct sunlight to prevent color fading.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our products, orders, shipping,
            and more.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12 last:mb-0">
              <h2 className="font-serif text-2xl font-bold mb-6">
                {category.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                {category.questions.map((item, questionIndex) => (
                  <AccordionItem
                    key={questionIndex}
                    value={`${categoryIndex}-${questionIndex}`}
                    className="bg-card rounded-lg px-6 border"
                  >
                    <AccordionTrigger className="text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* Still have questions */}
          <div className="mt-16 text-center bg-card rounded-xl p-8">
            <h3 className="font-serif text-xl font-bold mb-2">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-4">
              Can&apos;t find the answer you&apos;re looking for? Please chat with
              our friendly team.
            </p>
            <a
              href="https://wa.me/917839107737"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#128C7E] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
