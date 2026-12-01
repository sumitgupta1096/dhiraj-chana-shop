import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Dhiraj Chana Shop',
  description: 'Read the terms of service for Dhiraj Chana Shop. Understand the conditions for ordering our roasted snacks and legumes.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-orange-500 font-medium hover:text-orange-600 mb-6">
          ← Back to Home
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: November 30, 2026</p>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing or using this website, you agree to these Terms of Service. If you do not agree, please do not use our site. These terms apply to all visitors, customers, and others who access the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Products and Pricing</h2>
            <p>
              All snack items, pack sizes, and prices listed on this website are for informational purposes. Final pricing, availability, and product specifications are confirmed via WhatsApp at the time of order. All prices are in Indian Rupees (₹) and are subject to change without notice.
            </p>
            <p className="mt-2">
              We reserve the right to limit quantities on bulk orders, especially for seasonal and specialty items.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Ordering Process</h2>
            <p>
              Orders are placed and confirmed via WhatsApp. Clicking &quot;Order on WhatsApp&quot; opens a pre-formatted message; an order is not considered finalized until our team acknowledges it and confirms delivery or pickup arrangements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Freshness and Quality</h2>
            <p>
              All our snacks are freshly roasted daily. We stand behind the quality of every product we sell. If you are unsatisfied with any item at the time of delivery or pickup, please contact us immediately and we will do our best to resolve the issue.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Returns and Refunds</h2>
            <p>
              Due to the perishable nature of food products, we do not generally accept returns. Refunds or replacements are handled on a case-by-case basis at the time of delivery only. Please inspect your order upon receipt.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Intellectual Property</h2>
            <p>
              All content on this website, including images of our products, the Dhiraj Chana Shop name and logo, and textual descriptions, is the property of Dhiraj Chana Shop and is protected by copyright laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India, and any disputes arising shall be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}