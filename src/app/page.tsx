import Link from "next/link";
import { getAllProducts } from "@/lib/products";

const services = [
  { title: "Hotel & Resort", desc: "Bulk supply and installation for hotel rooms, lobbies, and function halls. Fire-rated, blackout, and sheer options.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { title: "Office & Commercial", desc: "Motorized blinds, sunscreen rollers, and venetian blinds for modern workspaces. Energy-efficient solutions.", icon: "M21 13.255A23.193 23.193 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { title: "Residential", desc: "Beautiful curtains and blinds for every room. Free measurement and professional installation across Malaysia.", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
];

const cities = [
  "Kuala Lumpur", "Petaling Jaya", "Shah Alam", "Penang", "Johor Bahru",
  "Ipoh", "Melaka", "Kota Kinabalu", "Kuching", "Singapore",
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "50+", label: "Hotel Partners" },
  { value: "13", label: "States Covered" },
  { value: "10K+", label: "Products Available" },
];

export default function HomePage() {
  const featuredProducts = getAllProducts().slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Premium Curtains &amp; Blinds for Every Space in Malaysia
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              From luxury hotel rooms to modern offices and beautiful homes.
              Curtain &amp; Blinds Factory by Artwork Fabrics delivers quality window treatments
              with free measurement and professional installation nationwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-block bg-[#C8A951] text-[#0F3A4D] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#D4B96A] transition-colors text-center"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/products"
                className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#1B5E7B] transition-colors text-center"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-[#1B5E7B]">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services / B2B Targeting */}
      <section className="py-20 section-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B5E7B] mb-4">
              Window Treatment Solutions for Every Sector
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Whether you manage a 5-star hotel chain or a cozy home, we supply and install
              curtains and blinds tailored to your exact requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((svc) => (
              <div key={svc.title} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-[#E8F4F8] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-[#1B5E7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={svc.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{svc.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{svc.desc}</p>
                <Link href="/services" className="text-[#1B5E7B] font-medium hover:underline">
                  Learn more &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products (SKU strategy) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B5E7B] mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse our extensive catalog of curtains and blinds. Looking for a specific SKU code?
              Search our full product range or contact us directly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-[#E8F4F8] to-[#D0E8F0] flex items-center justify-center">
                  <div className="text-center p-4">
                    <span className="text-sm font-mono bg-white px-3 py-1 rounded text-[#1B5E7B]">
                      SKU: {product.sku}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-[#C8A951] uppercase tracking-wider">
                    {product.subcategory}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1 group-hover:text-[#1B5E7B] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                  <div className="mt-4 flex gap-2 flex-wrap">
                    {product.features.slice(0, 3).map((f) => (
                      <span key={f} className="text-xs bg-[#E8F4F8] text-[#1B5E7B] px-2 py-1 rounded">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block bg-[#1B5E7B] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#0F3A4D] transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B5E7B] text-center mb-14">
            Why Choose Curtain &amp; Blinds Factory?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Nationwide Coverage", desc: "We serve all 13 states in Malaysia plus Singapore. Free measurement visits." },
              { title: "Wholesale Pricing", desc: "Direct from manufacturers. We offer trade pricing on bulk orders for hotels and developers." },
              { title: "Professional Installation", desc: "Our trained team handles everything from measurement to installation, guaranteed quality." },
              { title: "10,000+ SKUs", desc: "Extensive product catalog from leading wholesalers. If it exists, we can source it for you." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-16 h-16 bg-[#1B5E7B] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas / Local SEO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B5E7B] text-center mb-4">
            Serving All of Malaysia &amp; Singapore
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-10">
            Free measurement and professional installation available in all major cities.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span
                key={city}
                className="bg-[#E8F4F8] text-[#1B5E7B] px-5 py-2.5 rounded-full text-sm font-medium"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get a free consultation and measurement. No obligation, no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-block bg-[#C8A951] text-[#0F3A4D] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#D4B96A] transition-colors"
            >
              Request a Free Quote
            </Link>
            <a
              href="https://wa.me/60123456789?text=Hi%2C%20I%27d%20like%20a%20free%20consultation%20for%20curtains%20and%20blinds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#1B5E7B] transition-colors"
            >
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
