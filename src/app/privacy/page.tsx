import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Dhiraj Chana Shop',
  description: 'Read the privacy policy of Dhiraj Chana Shop. Learn how we handle your personal data and protect your privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-orange-500 font-medium hover:text-orange-600 mb-6">
          ← Back to Home
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: November 30, 2026</p>

        <div className="space-y-6 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Information We Collect</h2>
            <p>
              Dhiraj Chana Shop (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates a traditional roasted snacks and legume store located in Goregaon East, Mumbai, and provides online ordering redirection via WhatsApp. We collect information you provide directly to us when placing orders or contacting us, including your name, phone number, delivery address, and order preferences.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to fulfill your snack orders, process bulk party requests, communicate with you regarding order status via WhatsApp or phone, and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. WhatsApp Orders</h2>
            <p>
              When you click &quot;Order on WhatsApp&quot;, your order summary is transmitted directly to our official business line (+91 7021175392). WhatsApp&apos;s own privacy policies and terms apply to messages sent through their platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Cookies and Local Storage</h2>
            <p>
              We use local storage solely to remember your cart items across browsing sessions for your convenience. We do not track you across other websites or sell your data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please visit us at Dhiraj Chana Shop No.1, Radheshyam Bhavan, Aarey Rd, Goregaon East, Mumbai, 400063 or call us at +91 7021175392.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}