import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Artwork Fabrics | Curtain & Blinds Factory Malaysia",
  description:
    "Artwork Fabrics is the company behind Curtain & Blinds Factory — Malaysia's trusted supplier of premium window treatments for hotels, offices, and homes since establishment.",
  keywords: [
    "Artwork Fabrics", "curtain company Malaysia", "blinds supplier KL",
    "about Curtain Blinds Factory", "window treatment company Malaysia",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "About", url: "/about" }])) }} />

      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">About</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Curtain &amp; Blinds Factory by Artwork Fabrics — your trusted partner for premium window treatments across Malaysia and Singapore.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-[#1B5E7B] mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Artwork Fabrics operates Curtain &amp; Blinds Factory with a mission to make premium window treatments accessible to every business and home in Malaysia. We bridge the gap between international-quality curtain and blinds manufacturers and local businesses who need reliable supply, professional installation, and competitive pricing.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Operating across the entire Peninsular Malaysia, East Malaysia (Sabah &amp; Sarawak), and Singapore, we have built a network of trusted wholesalers, skilled installers, and satisfied clients spanning the hospitality, corporate, healthcare, and residential sectors.
            </p>

            <h2 className="text-3xl font-bold text-[#1B5E7B] mb-6 mt-12">What Sets Us Apart</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose mb-12">
              {[
                { title: "Extensive Product Range", desc: "Access to thousands of SKUs from leading manufacturers. If a specific product exists, we can source it for you." },
                { title: "Nationwide Reach", desc: "Installation teams across all 13 states in Malaysia plus Singapore. No project is too remote." },
                { title: "Trade Pricing", desc: "Direct relationships with wholesalers mean better pricing for you, whether it's 1 room or 1,000." },
                { title: "Project Expertise", desc: "Proven track record with 5-star hotels, corporate towers, hospitals, and large-scale developments." },
              ].map((item) => (
                <div key={item.title} className="bg-[#E8F4F8] rounded-xl p-6">
                  <h3 className="font-bold text-[#1B5E7B] text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-[#1B5E7B] mb-6">Company Details</h2>
            <div className="bg-gray-50 rounded-xl p-8 not-prose">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                <div>
                  <span className="text-sm text-gray-500">Company Name</span>
                  <p className="font-semibold text-gray-900">Artwork Fabrics</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Trading As</span>
                  <p className="font-semibold text-gray-900">Curtain &amp; Blinds Factory</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Service Area</span>
                  <p className="font-semibold text-gray-900">Peninsular Malaysia, East Malaysia, Singapore</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Specialization</span>
                  <p className="font-semibold text-gray-900">Curtains, Blinds, Window Treatments</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Sectors</span>
                  <p className="font-semibold text-gray-900">Hotels, Offices, Healthcare, Residential, Education</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Website</span>
                  <p className="font-semibold text-[#1B5E7B]">curtainandblindfactory.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#1B5E7B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-lg text-blue-100 mb-8">Whether you&apos;re a hotel chain, property developer, or homeowner — we&apos;d love to help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#C8A951] text-[#0F3A4D] px-8 py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors">Contact Us</Link>
            <Link href="/projects" className="border-2 border-white px-8 py-3.5 rounded-lg font-bold hover:bg-white hover:text-[#1B5E7B] transition-colors">View Our Projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
