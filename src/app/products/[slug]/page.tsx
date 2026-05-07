import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { productSchema, breadcrumbSchema } from "@/lib/schema";

// Static generation for all product pages
export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.sku} - ${product.name} | Buy in Malaysia`,
    description: `Looking for ${product.sku}? ${product.name} available from Curtain & Blinds Factory Malaysia. ${product.material}. Free measurement & installation. WhatsApp us now.`,
    keywords: [
      product.sku,
      `${product.sku} Malaysia`,
      `${product.sku} price`,
      `${product.sku} where to buy`,
      product.name,
      `${product.subcategory} Malaysia`,
      `buy ${product.subcategory.toLowerCase()} Malaysia`,
    ],
    alternates: { canonical: `https://curtainandblindfactory.com/products/${slug}` },
    openGraph: {
      title: `${product.sku} - ${product.name}`,
      description: product.description,
      type: "website",
      url: `https://curtainandblindfactory.com/products/${slug}`,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getAllProducts()
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${product.name} (SKU: ${product.sku}). Can you provide pricing and availability?`
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: product.category === "curtains" ? "Curtains" : "Blinds", url: `/${product.category}` },
        { name: product.name, url: `/products/${slug}` },
      ])) }} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#1B5E7B]">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/${product.category}`} className="hover:text-[#1B5E7B] capitalize">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.sku}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image Placeholder */}
          <div className="aspect-square bg-gradient-to-br from-[#E8F4F8] to-[#D0E8F0] rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <span className="text-2xl font-mono bg-white/80 px-6 py-3 rounded-lg text-[#1B5E7B] font-bold">
                {product.sku}
              </span>
              <p className="text-sm text-[#1B5E7B]/60 mt-4">Product image coming soon</p>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <span className="inline-block text-sm font-medium text-[#C8A951] uppercase tracking-wider mb-2">
              {product.subcategory}
            </span>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <p className="text-lg font-mono text-[#1B5E7B] mb-6">SKU: {product.sku}</p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.description}</p>

            {/* Specs Table */}
            <div className="border border-gray-200 rounded-xl overflow-hidden mb-8">
              <div className="bg-gray-50 px-6 py-3 font-semibold text-gray-700 border-b">Specifications</div>
              <div className="divide-y">
                <div className="flex px-6 py-3">
                  <span className="w-40 text-gray-500 text-sm">Material</span>
                  <span className="text-gray-900">{product.material}</span>
                </div>
                <div className="flex px-6 py-3">
                  <span className="w-40 text-gray-500 text-sm">Dimensions</span>
                  <span className="text-gray-900">{product.dimensions}</span>
                </div>
                <div className="flex px-6 py-3">
                  <span className="w-40 text-gray-500 text-sm">Colors</span>
                  <span className="text-gray-900">{product.colors.join(", ")}</span>
                </div>
                <div className="flex px-6 py-3">
                  <span className="w-40 text-gray-500 text-sm">Category</span>
                  <span className="text-gray-900">{product.subcategory}</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="font-semibold text-gray-900 mb-3">Key Features</h2>
              <div className="flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <span key={f} className="bg-[#E8F4F8] text-[#1B5E7B] px-3 py-1.5 rounded-lg text-sm font-medium">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/60123456789?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#20BD5A] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
                </svg>
                WhatsApp Us About {product.sku}
              </a>
              <Link
                href="/quote"
                className="flex items-center justify-center w-full bg-[#1B5E7B] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#0F3A4D] transition-colors"
              >
                Request Detailed Quote
              </Link>
              <a href="tel:+60123456789" className="flex items-center justify-center w-full border-2 border-[#1B5E7B] text-[#1B5E7B] py-4 rounded-xl font-bold text-lg hover:bg-[#E8F4F8] transition-colors">
                Call: +60 12-345 6789
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t">
            <h2 className="text-2xl font-bold text-[#1B5E7B] mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((rp) => (
                <Link key={rp.slug} href={`/products/${rp.slug}`} className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all group">
                  <span className="text-xs font-mono bg-white text-[#1B5E7B] px-2 py-1 rounded border">{rp.sku}</span>
                  <h3 className="text-lg font-bold mt-3 group-hover:text-[#1B5E7B] transition-colors">{rp.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{rp.material}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
