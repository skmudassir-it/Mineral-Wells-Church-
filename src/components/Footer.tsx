import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#1E3A8A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image src="/Logo.png" alt="Mineral Wells Church Logo" width={40} height={40} className="rounded-full object-cover" />
            <span className="font-bold text-white text-base">Mineral Wells Church</span>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            A Christ-centered community in Olive Branch, MS where you can belong, grow, and serve.
          </p>
          <a
            href="https://www.facebook.com/mineralwellsumc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-[#FBBF24] hover:text-white transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.024 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796v8.437C19.612 23.093 24 18.097 24 12.073z" />
            </svg>
            Follow us on Facebook
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Ministries", "/ministries"],
              ["Sermons", "/sermons"],
              ["Events", "/events"],
              ["Plan Your Visit", "/visit"],
              ["Give", "/give"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-[#FBBF24] transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-white mb-4">Contact</h3>
          <address className="not-italic text-sm text-white/70 space-y-2">
            <p>5400 Center Hill Rd.</p>
            <p>Olive Branch, MS 38654</p>
            <p className="mt-3">
              <a href="tel:6628952208" className="hover:text-[#FBBF24] transition-colors">
                (662) 895-2208
              </a>
            </p>
            <p>
              <a href="mailto:info@mineralwellschurch.org" className="hover:text-[#FBBF24] transition-colors">
                info@mineralwellschurch.org
              </a>
            </p>
          </address>
        </div>

        {/* Service Times */}
        <div>
          <h3 className="font-semibold text-white mb-4">Service Times</h3>
          <div className="text-sm text-white/70 space-y-2">
            <p className="font-medium text-white">Sunday Worship</p>
            <p>10:00 AM</p>
            <p className="font-medium text-white mt-4">Wednesday</p>
            <p>Youth Night — 6:30 PM</p>
          </div>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=5400+Center+Hill+Rd+Olive+Branch+MS+38654"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#FBBF24] hover:text-white transition-colors text-sm font-medium"
          >
            Get Directions →
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Mineral Wells Church. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
