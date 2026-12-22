import WhatsAppIcon from './WhatsAppIcon';
import React from 'react';
import { Mail, MapPin, ExternalLink } from 'lucide-react';
import { ECOMMERCE_URLS, navLinks } from '../config/links';

const Footer = ({ ref }) => {
  return (
    <footer ref={ref} className="bg-[#062e28] pt-16 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-9 mb-12">
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-4 group">
              <div className="h-16 w-auto flex items-center transition-all duration-500 group-hover:scale-105">
                <img
                  src="/martbusy-logo.webp"
                  alt="MartBusy Logo"
                  loading="lazy"
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="text-2xl font-black font-display tracking-tight text-white leading-none">
                Mart<span className="text-emerald-500">Busy</span>
              </span>
            </a>
            <p className="text-emerald-50/80 leading-relaxed">
              Connect your online store to BUSY and manage orders, prices and stock in one place.
            </p>
            <a
              href={ECOMMERCE_URLS.company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25d366] px-5 py-3 text-sm font-bold text-[#042e22] hover:bg-[#70eb9d] transition-colors"
            >
              <WhatsAppIcon size={22} />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map(({ name, href }) => (
                <li key={href}>
                  <a href={href} className="text-emerald-50/80 hover:text-lime-200 transition-colors font-medium">{name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">E-Commerce Portals</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={ECOMMERCE_URLS.clientEcommerce.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-50/80 hover:text-lime-200 transition-colors font-semibold"
                >
                  {ECOMMERCE_URLS.clientEcommerce.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={ECOMMERCE_URLS.adminEcommerce.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-50/80 hover:text-lime-200 transition-colors font-semibold"
                >
                  {ECOMMERCE_URLS.adminEcommerce.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              {['Web Development', 'Store Setup', '24/7 Support'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-emerald-50/80 hover:text-lime-200 transition-colors font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-emerald-50/80">
                <MapPin size={18} className="shrink-0 text-emerald-300" />
                <span className="font-medium">E1/2 Shashi garden, mayur vihar phase 1, delhi, India 110091</span>
              </li>
              {/* <li className="flex items-center gap-3 text-emerald-50/80">
                <Phone size={18} className="shrink-0 text-emerald-300" />
                <span className="font-medium">+91 8076 901 732</span>
              </li> */}
              <li className="flex items-center gap-3 text-emerald-50/80">
                <Mail size={18} className="shrink-0 text-emerald-300" />
                <span className="font-medium">Info@Logicfirst.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-emerald-800 flex flex-col md:flex-row items-center justify-between gap-4 text-emerald-50/80 text-sm font-medium">
          <p>
            © {new Date().getFullYear()} MartBusy • Powered by{' '}
            <a
              href={ECOMMERCE_URLS.company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lime-200 font-semibold hover:text-lime-200 transition-colors"
            >
              {ECOMMERCE_URLS.company.name}
            </a>
            . All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="hover:text-lime-200 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-lime-200 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
