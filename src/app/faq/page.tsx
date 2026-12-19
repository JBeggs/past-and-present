import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo-metadata'
import { DEFAULT_CONTACT } from '@/lib/storefront-branding'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    'FAQ | Past and Present',
    'Answers about ordering, delivery included in the price, collection in Hartbeespoort, payment and returns at Past and Present.',
  )
}

const faqs = [
  {
    question: 'Is delivery really included in the price?',
    answer:
      'Yes. The price you see on the product page includes courier delivery across South Africa. There is no separate shipping fee added at checkout for standard delivery.',
  },
  {
    question: 'Where do I collect my order?',
    answer: `You can collect at ${DEFAULT_CONTACT.address}. Choose collection at checkout and we will contact you when your order is ready.`,
  },
  {
    question: 'What are Ingco 20V bundles?',
    answer:
      'Bundled kits pair an Ingco 20V tool with batteries and/or a charger at one bundle price — for example a drill kit with a spare battery, an angle grinder with battery, or a battery with fast charger.',
  },
  {
    question: 'Can I request a trade or bulk quote?',
    answer:
      'Yes. Send your tool list or repeat lines through the contact form or email. We will quote stock, collection, or delivery in writing.',
  },
  {
    question: 'Which payment methods do you accept?',
    answer:
      'We accept credit and debit cards through Yoco at checkout, including Visa and Mastercard.',
  },
  {
    question: 'What is your returns policy?',
    answer:
      'If something is faulty or not as described, contact us within 14 days. See our Returns page for the full process.',
  },
  {
    question: 'Do you deliver outside Hartbeespoort?',
    answer:
      'We deliver throughout South Africa by courier. Delivery is included in the listed price.',
  },
  {
    question: 'How do I ask about the right bit, blade or tool?',
    answer:
      'Use the contact form with dimensions, a photo, or a short description of the job. We will recommend from what we stock or source it for you.',
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-vintage-background">
      <section className="py-12 bg-vintage-primary text-white">
        <div className="container-wide">
          <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-green-100">
            Ordering, delivery, collection, and payment at Past and Present
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-narrow">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="card group">
                <summary className="p-6 cursor-pointer list-none flex items-center justify-between">
                  <h3 className="font-semibold text-text pr-4">{faq.question}</h3>
                  <ChevronDown className="w-5 h-5 text-text-muted flex-shrink-0 group-open:hidden" />
                  <ChevronUp className="w-5 h-5 text-text-muted flex-shrink-0 hidden group-open:block" />
                </summary>
                <div className="px-6 pb-6 pt-0">
                  <p className="text-text-light">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center p-8 bg-white rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold font-playfair text-text mb-2">
              Still have questions?
            </h2>
            <p className="text-text-muted mb-4">
              Email us at {DEFAULT_CONTACT.email} or call / WhatsApp {DEFAULT_CONTACT.phone}.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}