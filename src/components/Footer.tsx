import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0F3A4D] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2">Curtain &amp; Blinds Factory</h3>
            <p className="text-sm text-gray-300 mb-1">by Artwork Fabrics</p>
            <p className="text-sm text-gray-400 mt-4 leading-relaxed">
              Premium curtain and blinds supplier serving hotels, offices, and homes across
              Peninsular Malaysia, East Malaysia, and Singapore.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-[#C8A951] mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/curtains" className="hover:text-white transition-colors">Blackout Curtains</Link></li>
              <li><Link href="/curtains" className="hover:text-white transition-colors">Sheer Curtains</Link></li>
              <li><Link href="/curtains" className="hover:text-white transition-colors">Dimout Curtains</Link></li>
              <li><Link href="/blinds" className="hover:text-white transition-colors">Roller Blinds</Link></li>
              <li><Link href="/blinds" className="hover:text-white transition-colors">Venetian Blinds</Link></li>
              <li><Link href="/blinds" className="hover:text-white transition-colors">Zebra Blinds</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[#C8A951] mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/services" className="hover:text-white transition-colors">Free Measurement</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Professional Installation</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Hotel &amp; Corporate Projects</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Motorized Solutions</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#C8A951] mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-2">
                <span>Phone:</span>
                <a href="tel:+60123456789" className="hover:text-white transition-colors">+60 12-345 6789</a>
              </li>
              <li className="flex gap-2">
                <span>Email:</span>
                <a href="mailto:info@curtainandblindfactory.com" className="hover:text-white transition-colors">
                  info@curtainandblindfactory.com
                </a>
              </li>
              <li className="flex gap-2">
                <span>WhatsApp:</span>
                <a
                  href="https://wa.me/60123456789?text=Hi%2C%20I%27m%20interested%20in%20curtains%20and%20blinds"
                  className="hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat with us
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <h5 className="text-xs text-gray-400 uppercase tracking-wider mb-2">Service Areas</h5>
              <p className="text-sm text-gray-300">
                Kuala Lumpur &middot; Penang &middot; Johor Bahru &middot; Kota Kinabalu &middot;
                Kuching &middot; Ipoh &middot; Melaka &middot; Singapore
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Artwork Fabrics. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
