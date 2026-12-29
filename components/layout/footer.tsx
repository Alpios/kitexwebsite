import * as React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, MessageCircle } from "lucide-react";
import { Container } from "../ui/container";
import { productCategories } from "@/data/products";
import { COMPANY, getWhatsAppLink } from "@/constants/company";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-clear-floating-controls className="bg-gray-900 text-gray-400 border-t border-gray-800 font-sans mt-auto">
      {/* Main Footer Links */}
      <div className="py-16 border-b border-gray-800">
        <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1 text-white" aria-label={`${COMPANY.name} Home`}>
              <span className="text-xl font-black tracking-tight text-primary">KITEX</span>
              <span className="text-xl font-semibold tracking-tight text-white ml-0.5">TRADING</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Established in Doha, Qatar, {COMPANY.name} is a premium supplier of industrial spare parts. With over 25 years of technical expertise, we supply genuine products to support industrial infrastructure.
            </p>
            <div className="text-xs text-gray-400 flex flex-col gap-1.5 pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary shrink-0" />
                <span>Over 25 Years of Engineering & Sourcing Expertise</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase">Company</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-white transition-colors">Supported Brands</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products & Categories */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase">Products</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {productCategories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/products#${cat.slug}`} className="hover:text-white transition-colors">
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase">Contact & Hours</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400">Doha, Qatar</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-primary shrink-0" />
                <a href={`tel:${COMPANY.phoneRaw}`} className="text-gray-400 hover:text-white transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-primary shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="text-gray-400 hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="size-4 text-[#25D366] shrink-0" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
                  className="text-gray-400 hover:text-[#25D366] transition-colors"
                >
                  WhatsApp: {COMPANY.whatsappDisplay}
                </a>
              </li>
              <li className="border-t border-gray-800 pt-3 mt-1">
                <div className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Business Hours:</div>
                <div className="text-xs text-gray-400">Sat – Thu: 8:00 AM – 5:30 PM</div>
                <div className="text-xs text-gray-400">Friday: Closed</div>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      {/* Sub Footer */}
      <div className="py-6 bg-gray-950 text-xs text-gray-400">
        <Container className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            &copy; {currentYear} {COMPANY.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
