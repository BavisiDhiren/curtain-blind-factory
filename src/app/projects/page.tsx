import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Projects | Hotel & Corporate Curtain Installations",
  description:
    "View our portfolio of curtain and blinds installations for hotels, offices, hospitals, and commercial buildings across Malaysia. Trusted by leading hospitality brands.",
  keywords: [
    "hotel curtain installation Malaysia", "corporate blinds project", "curtain project portfolio",
    "hotel window treatments Malaysia", "commercial curtain installer",
  ],
  alternates: { canonical: "https://curtainandblindfactory.com/projects" },
};

const projects = [
  {
    title: "5-Star Hotel — Kuala Lumpur",
    type: "Hotel & Resort",
    scope: "420 rooms — Blackout curtains, sheer curtains, motorized tracks",
    desc: "Complete window treatment solution for a luxury 5-star hotel in KLCC. Supplied and installed blackout and sheer curtain systems across all guest rooms, suites, function halls, and lobby areas. Fire-rated fabrics compliant with BS 5867.",
    duration: "6 weeks",
    tags: ["Blackout Curtains", "Sheer Curtains", "Motorized Tracks", "Fire-Rated"],
  },
  {
    title: "Corporate Office Tower — Petaling Jaya",
    type: "Office & Commercial",
    scope: "32 floors — Motorized roller blinds, sunscreen fabric",
    desc: "Motorized roller blind installation across a Grade-A office tower. 3% openness sunscreen fabric for glare reduction while maintaining city views. Integrated with the building management system for automated scheduling.",
    duration: "4 weeks",
    tags: ["Roller Blinds", "Motorized", "Sunscreen", "BMS Integration"],
  },
  {
    title: "Boutique Resort — Langkawi",
    type: "Hotel & Resort",
    scope: "85 villas — Linen curtains, bamboo blinds",
    desc: "Natural-themed window treatments for an eco-luxury resort. Linen-textured curtains paired with bamboo roller blinds to complement the tropical island setting. UV-resistant fabrics selected for longevity.",
    duration: "3 weeks",
    tags: ["Linen Curtains", "Bamboo Blinds", "UV-Resistant", "Eco-Friendly"],
  },
  {
    title: "Private Hospital — Penang",
    type: "Healthcare",
    scope: "200 rooms — Antimicrobial curtains, venetian blinds",
    desc: "Specialized window treatments for a private hospital. Antimicrobial curtain fabrics for patient rooms and wards, aluminium venetian blinds for consultation rooms and offices. All materials compliant with healthcare hygiene standards.",
    duration: "4 weeks",
    tags: ["Antimicrobial", "Healthcare", "Venetian Blinds", "Hygiene-Rated"],
  },
  {
    title: "Condominium Development — Johor Bahru",
    type: "Property Development",
    scope: "3 towers, 1,200 units — Curtain packages for show units and residents",
    desc: "Partnered with a major developer to supply curtain and blinds packages for an integrated development near the Johor-Singapore border. Show unit styling plus affordable resident packages with multiple design options.",
    duration: "Ongoing (phased)",
    tags: ["Bulk Supply", "Show Unit", "Resident Packages", "Developer Partner"],
  },
  {
    title: "International School — Kota Kinabalu",
    type: "Education",
    scope: "45 classrooms, 3 halls — Blackout blinds, curtains",
    desc: "Window treatment solution for a new international school campus in Sabah. Blackout roller blinds for classrooms (projection-friendly), stage curtains for the auditorium, and decorative curtains for the main reception.",
    duration: "2 weeks",
    tags: ["Education", "Blackout Blinds", "Stage Curtains", "East Malaysia"],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Projects", url: "/projects" }])) }} />

      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Projects</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            From 5-star hotels to corporate offices and hospitals — see how we deliver quality window treatments at scale across Malaysia.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <article key={project.title} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                {/* Placeholder visual */}
                <div className="h-48 bg-gradient-to-br from-[#E8F4F8] to-[#D0E8F0] flex items-center justify-center">
                  <span className="text-sm font-medium text-[#1B5E7B]/60 bg-white/60 px-4 py-2 rounded-lg">
                    Project photo coming soon
                  </span>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium bg-[#C8A951]/20 text-[#C8A951] px-3 py-1 rounded-full">
                      {project.type}
                    </span>
                    <span className="text-xs text-gray-400">{project.duration}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h2>
                  <p className="text-sm font-medium text-[#1B5E7B] mb-3">{project.scope}</p>
                  <p className="text-gray-600 leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-[#E8F4F8] text-[#1B5E7B] px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#1B5E7B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-lg text-blue-100 mb-8">We handle projects of all sizes — from single rooms to 1,000+ unit developments.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-[#C8A951] text-[#0F3A4D] px-8 py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors">Discuss Your Project</Link>
            <a href="https://wa.me/60123456789" target="_blank" rel="noopener noreferrer" className="border-2 border-white px-8 py-3.5 rounded-lg font-bold hover:bg-white hover:text-[#1B5E7B] transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
