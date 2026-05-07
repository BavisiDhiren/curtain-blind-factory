import type { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "All Products | Curtains & Blinds Catalog Malaysia",
  description: "Browse our full catalog of curtains and blinds. Search by SKU code, material, or type. Free measurement and installation across Malaysia.",
  alternates: { canonical: "https://curtainandblindfactory.com/products" },
};

export default function ProductsPage() {
  const products = getAllProducts();
  const curtains = products.filter((p) => p.category === "curtains");
  const blinds = products.filter((p) => p.category === "blinds");

  return (
    <>
      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Product Catalog</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Browse our full range of curtains and blinds. Looking for a specific SKU code? All products are available with free measurement and installation.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#1B5E7B] mb-8">Curtains ({curtains.length} products)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {curtains.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono bg-[#E8F4F8] text-[#1B5E7B] px-2 py-1 rounded font-bold">{product.sku}</span>
                  <span className="text-xs text-[#C8A951] font-medium">{product.subcategory}</span>
                </div>
                <h3 className="text-lg font-bold group-hover:text-[#1B5E7B] transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{product.material}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
                <div className="mt-3 flex gap-1 flex-wrap">
                  {product.colors.slice(0, 3).map((c) => (
                    <span key={c} className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">{c}</span>
                  ))}
                  {product.colors.length > 3 && <span className="text-xs text-gray-400">+{product.colors.length - 3} more</span>}
                </div>
              </Link>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[#1B5E7B] mb-8">Blinds ({blinds.length} products)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blinds.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono bg-[#E8F4F8] text-[#1B5E7B] px-2 py-1 rounded font-bold">{product.sku}</span>
                  <span className="text-xs text-[#C8A951] font-medium">{product.subcategory}</span>
                </div>
                <h3 className="text-lg font-bold group-hover:text-[#1B5E7B] transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{product.material}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
