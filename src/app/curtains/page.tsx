import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "@/lib/products";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Curtains Malaysia | Blackout, Sheer & Dimout Curtains",
  description:
    "Premium curtain fabrics and installation in Malaysia. Blackout curtains, sheer curtains, dimout curtains for hotels, offices and homes. Free measurement. WhatsApp us now.",
  keywords: [
    "curtains Malaysia", "blackout curtains KL", "sheer curtains Malaysia",
    "dimout curtains", "hotel curtains supplier", "curtain installation Malaysia",
    "curtain fabric supplier KL", "custom curtains Penang", "curtains Johor Bahru",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/curtains" },
};

const subcategories = [
  {
    name: "Blackout Curtains",
    slug: "blackout",
    desc: "99.9% light blocking. Ideal for hotel rooms, bedrooms, and media rooms. Fire-rated options available for commercial projects.",
    keywords: "blackout curtains Malaysia, hotel blackout curtains, room darkening curtains KL",
  },
  {
    name: "Sheer Curtains",
    slug: "sheer",
    desc: "Elegant voile and sheer fabrics that filter light beautifully. Perfect for living rooms, hotel lobbies, and reception areas.",
    keywords: "sheer curtains Malaysia, voile curtains KL, sheer fabric supplier",
  },
  {
    name: "Dimout Curtains",
    slug: "dimout",
    desc: "85-90% light reduction with sophisticated textures. The perfect balance between blackout and sheer for hotel suites and upscale homes.",
    keywords: "dimout curtains Malaysia, semi-blackout curtains, hotel dimout curtains",
  },
  {
    name: "Linen & Natural Curtains",
    slug: "linen",
    desc: "Natural fiber and linen-look curtains for an organic, relaxed aesthetic. Popular in boutique hotels and contemporary homes.",
    keywords: "linen curtains Malaysia, natural curtains KL, organic curtain fabric",
  },
  {
    name: "Motorized Curtains",
    slug: "motorized",
    desc: "Smart motorized curtain tracks with remote control, timer, and smart home integration. Somfy and Dooya compatible.",
    keywords: "motorized curtains Malaysia, smart curtains KL, automated curtain tracks",
  },
];

const faqs = [
  { question: "What types of curtains do you supply in Malaysia?", answer: "We supply blackout curtains, sheer curtains, dimout curtains, linen curtains, and motorized curtain systems. All available with professional installation across Peninsular Malaysia, East Malaysia, and Singapore." },
  { question: "Do you provide free measurement for curtains?", answer: "Yes, we offer free on-site measurement in all major cities including Kuala Lumpur, Penang, Johor Bahru, Kota Kinabalu, and Kuching." },
  { question: "Can you supply fire-rated curtains for hotels?", answer: "Absolutely. We carry fire-rated curtain fabrics compliant with BS 5867 standards, specifically designed for hotels, hospitals, and commercial buildings." },
  { question: "How long does curtain installation take?", answer: "For residential projects, installation typically takes 1-2 days. For hotel projects with multiple rooms, we work with your project timeline and can complete up to 50 rooms per day." },
];

export default function CurtainsPage() {
  const curtainProducts = getProductsByCategory("curtains");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Curtains", url: "/curtains" },
          ])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Curtains</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Curtains Malaysia — Premium Fabrics &amp; Professional Installation
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            From blackout curtains for hotels to elegant sheers for luxury homes.
            Curtain &amp; Blinds Factory supplies and installs premium curtain fabrics across all of Malaysia and Singapore.
          </p>
        </div>
      </section>

      {/* Subcategories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10">Our Curtain Range</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subcategories.map((cat) => (
              <article key={cat.slug} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#E8F4F8] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#1B5E7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{cat.desc}</p>
                <Link href="/quote" className="text-[#1B5E7B] font-medium hover:underline">
                  Get pricing &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products from catalog */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10">Curtain Products by SKU</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {curtainProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all group"
              >
                <span className="text-xs font-mono bg-[#E8F4F8] text-[#1B5E7B] px-2 py-1 rounded">
                  {product.sku}
                </span>
                <h3 className="text-lg font-bold mt-3 group-hover:text-[#1B5E7B] transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mt-2">{product.material}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10 text-center">
            Frequently Asked Questions About Curtains
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-gray-200 rounded-xl p-6 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  {faq.question}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1B5E7B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Need Curtains for Your Project?</h2>
          <p className="text-lg text-blue-100 mb-8">Get a free quote with measurement. We deliver and install across Malaysia.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-[#C8A951] text-[#0F3A4D] px-8 py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors">
              Request a Quote
            </Link>
            <a href="https://wa.me/60123456789" target="_blank" rel="noopener noreferrer" className="border-2 border-white px-8 py-3.5 rounded-lg font-bold hover:bg-white hover:text-[#1B5E7B] transition-colors">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
