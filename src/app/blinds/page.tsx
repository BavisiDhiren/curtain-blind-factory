import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "@/lib/products";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blinds Malaysia | Roller, Venetian, Zebra & Motorized Blinds",
  description:
    "Premium blinds supplier in Malaysia. Roller blinds, venetian blinds, zebra blinds, motorized blinds for offices, hotels and homes. Free measurement & installation.",
  keywords: [
    "blinds Malaysia", "roller blinds KL", "venetian blinds Malaysia",
    "zebra blinds", "motorized blinds Malaysia", "office blinds supplier",
    "blinds installation", "window blinds Penang", "blinds Johor Bahru",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/blinds" },
};

const subcategories = [
  { name: "Roller Blinds", desc: "Clean, modern look with excellent light control. Available in sunscreen, translucent, and blackout options. Motorization available." },
  { name: "Venetian Blinds", desc: "Classic aluminium or timber venetian blinds with precise tilt control. Ideal for offices, clinics, and commercial buildings." },
  { name: "Zebra Blinds", desc: "Dual-layer day/night blinds with alternating sheer and opaque stripes for versatile light control. Modern design." },
  { name: "Vertical Blinds", desc: "Perfect for large windows and sliding doors. Available in fabric, PVC, and aluminium. Popular in offices." },
  { name: "Motorized Blinds", desc: "Smart motorized systems with remote, timer, and smart home integration. Somfy and Dooya compatible for automated control." },
];

const faqs = [
  { question: "What types of blinds do you supply in Malaysia?", answer: "We supply roller blinds, venetian blinds, zebra blinds, vertical blinds, and motorized blind systems across all of Malaysia and Singapore." },
  { question: "Can you install motorized blinds for my office?", answer: "Yes, we specialize in motorized blind installations for offices and commercial buildings. We work with Somfy and Dooya motorization systems." },
  { question: "Do you offer bulk pricing on blinds for hotel projects?", answer: "Absolutely. We offer special trade pricing for hotel and corporate projects. Contact us for a bulk quote on any quantity." },
];

export default function BlindsPage() {
  const blindProducts = getProductsByCategory("blinds");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blinds", url: "/blinds" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Blinds</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Blinds Malaysia — All Types, Professionally Installed</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Roller blinds, venetian blinds, zebra blinds, and motorized solutions for offices, hotels, and homes across Malaysia.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10">Our Blinds Range</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subcategories.map((cat) => (
              <article key={cat.name} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{cat.name}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{cat.desc}</p>
                <Link href="/quote" className="text-[#1B5E7B] font-medium hover:underline">Get pricing &rarr;</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10">Blinds Products by SKU</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blindProducts.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all group">
                <span className="text-xs font-mono bg-[#E8F4F8] text-[#1B5E7B] px-2 py-1 rounded">{product.sku}</span>
                <h3 className="text-lg font-bold mt-3 group-hover:text-[#1B5E7B] transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{product.material}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10 text-center">Frequently Asked Questions About Blinds</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-gray-200 rounded-xl p-6 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  {faq.question}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#1B5E7B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Need Blinds for Your Space?</h2>
          <p className="text-lg text-blue-100 mb-8">Free measurement and installation across Malaysia. Contact us today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-[#C8A951] text-[#0F3A4D] px-8 py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors">Request a Quote</Link>
            <a href="https://wa.me/60123456789" target="_blank" rel="noopener noreferrer" className="border-2 border-white px-8 py-3.5 rounded-lg font-bold hover:bg-white hover:text-[#1B5E7B] transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
