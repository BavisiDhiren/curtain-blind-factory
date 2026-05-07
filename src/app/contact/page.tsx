import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us | Curtain & Blinds Factory Malaysia",
  description:
    "Contact Curtain & Blinds Factory for a free quote. WhatsApp, call, or email us. Offices across Malaysia — KL, Penang, Johor Bahru, Kota Kinabalu, Kuching. Free measurement visits.",
  keywords: [
    "contact curtain supplier Malaysia", "curtain blinds quote KL",
    "WhatsApp curtain supplier", "curtain shop near me Malaysia",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }])) }} />

      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Get in touch for a free consultation and measurement. We respond within 2 hours during business hours.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-[#1B5E7B] mb-8">Get In Touch</h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">WhatsApp (Fastest)</h3>
                    <a href="https://wa.me/60123456789" target="_blank" rel="noopener noreferrer" className="text-[#1B5E7B] hover:underline text-lg">
                      +60 12-345 6789
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Instant response during business hours</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#1B5E7B] rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a href="tel:+60123456789" className="text-[#1B5E7B] hover:underline text-lg">+60 12-345 6789</a>
                    <p className="text-sm text-gray-500 mt-1">Mon–Sat, 9:00 AM – 6:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#1B5E7B] rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <a href="mailto:info@curtainandblindfactory.com" className="text-[#1B5E7B] hover:underline">
                      info@curtainandblindfactory.com
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We reply within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              <div className="mt-12">
                <h3 className="font-bold text-gray-900 mb-4">Service Areas</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Kuala Lumpur & Selangor", "Penang", "Johor Bahru", "Ipoh & Perak",
                    "Melaka", "Negeri Sembilan", "Kedah", "Pahang",
                    "Terengganu", "Kelantan", "Kota Kinabalu (Sabah)", "Kuching (Sarawak)",
                    "Singapore", "All other areas",
                  ].map((area) => (
                    <div key={area} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-[#1B5E7B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-[#1B5E7B] mb-8">Send Us an Enquiry</h2>
              <div className="bg-gray-50 rounded-2xl p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
