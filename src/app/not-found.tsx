import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#1B5E7B] mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Browse our products or get in touch with us.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="bg-[#1B5E7B] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0F3A4D] transition-colors">
            Go Home
          </Link>
          <Link href="/products" className="border-2 border-[#1B5E7B] text-[#1B5E7B] px-6 py-3 rounded-lg font-semibold hover:bg-[#E8F4F8] transition-colors">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
