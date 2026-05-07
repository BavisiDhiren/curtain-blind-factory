import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Curtain & Blinds Services | Installation, Measurement & Motorization",
  description:
    "Professional curtain and blinds services across Malaysia. Free measurement, expert installation, motorized solutions, hotel & corporate projects. Serving KL, Penang, JB, East Malaysia & Singapore.",
  keywords: [
    "curtain installation Malaysia", "blinds installation KL", "free curtain measurement",
    "motorized curtain installation", "hotel curtain project Malaysia", "corporate blinds installation",
    "curtain fitting service Penang", "blinds fitting Johor Bahru",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/services" },
};

const services = [
  {
    title: "Free On-Site Measurement",
    desc: "Our trained consultants visit your premises to take precise measurements, assess lighting conditions, and recommend the best window treatment solutions. Available in all major cities across Malaysia.",
    features: ["No-obligation visit", "Expert recommendations", "Same-week appointments", "All 13 states + Singapore"],
  },
  {
    title: "Professional Installation",
    desc: "Our experienced installation teams ensure perfect fitting with clean, efficient workmanship. We handle everything from wall mounting to motorized track installation, leaving your space spotless.",
    features: ["Trained installers", "Clean workmanship", "Hardware included", "Post-install inspection"],
  },
  {
    title: "Hotel & Resort Projects",
    desc: "End-to-end project management for hospitality clients. From fabric selection to bulk supply and phased installation across hundreds of rooms with minimal disruption to operations.",
    features: ["Bulk trade pricing", "Phased installation", "Fire-rated fabrics (BS 5867)", "Project management included"],
  },
  {
    title: "Corporate & Office Fit-Out",
    desc: "Modern window solutions for offices, clinics, hospitals, and commercial buildings. Specializing in motorized blinds, sunscreen rollers, and automated systems with smart building integration.",
    features: ["Motorized systems", "Energy-efficient options", "Smart home integration", "Maintenance contracts"],
  },
  {
    title: "Motorized & Smart Solutions",
    desc: "Upgrade to motorized curtains and blinds with remote control, timer scheduling, and integration with smart home systems. We work with Somfy, Dooya, and other leading motor brands.",
    features: ["Somfy & Dooya motors", "Remote & timer control", "Smart home compatible", "Retrofit available"],
  },
  {
    title: "Consultation & Design",
    desc: "Not sure what you need? Our design consultants help you choose the right fabrics, colors, and styles to complement your interior design. We bring fabric samples to your premises.",
    features: ["Free fabric samples", "Color matching", "Interior design advice", "3D visualization available"],
  },
];

const faqs = [
  { question: "Do you charge for measurement visits?", answer: "No, all measurement visits are completely free and come with no obligation. Our consultant will visit your premises, take measurements, and provide recommendations and a quote." },
  { question: "How long does installation take?", answer: "Residential projects typically take 1-2 days. For commercial and hotel projects, we can install up to 50 rooms per day with our dedicated team." },
  { question: "Do you service East Malaysia?", answer: "Yes, we serve all of Peninsular Malaysia, Sabah, Sarawak, and Singapore. We have installation teams across the country." },
  { question: "Can you retrofit motorized systems to existing curtains?", answer: "In many cases, yes. Our team can assess your existing curtain tracks and advise on motorization options. Somfy and Dooya motors can often be retrofitted to compatible tracks." },
];

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Services</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            From free measurement to professional installation — we handle every step of your curtain and blinds project across Malaysia and Singapore.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <article key={svc.title} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-bold text-gray-900 mb-3">{svc.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-5">{svc.desc}</p>
                <ul className="space-y-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-[#1B5E7B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Contact Us", desc: "WhatsApp, call, or fill in our quote form with your requirements." },
              { step: "2", title: "Free Measurement", desc: "Our consultant visits your premises to measure and recommend solutions." },
              { step: "3", title: "Choose & Confirm", desc: "Review fabric samples, select your products, and confirm your order." },
              { step: "4", title: "Installation", desc: "Our team installs everything professionally. You enjoy your new space." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-[#1B5E7B] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1B5E7B] mb-10 text-center">Service FAQs</h2>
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
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-blue-100 mb-8">Book your free measurement visit today. No obligation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-[#C8A951] text-[#0F3A4D] px-8 py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors">Request a Quote</Link>
            <a href="https://wa.me/60123456789?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20measurement%20visit" target="_blank" rel="noopener noreferrer" className="border-2 border-white px-8 py-3.5 rounded-lg font-bold hover:bg-white hover:text-[#1B5E7B] transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
