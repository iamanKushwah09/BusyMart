import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Store, LayoutDashboard, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';
import { ECOMMERCE_URLS, navLinks } from '../config/links';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    let sections = [];
    let bottom = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      const active = sections.find(section => y + 160 >= section.top);
      setIsScrolled(y > 20);
      setActiveSection(y >= bottom && bottom > 0 ? '#contact' : active?.href ?? '#home');
    };

    const measure = () => {
      sections = navLinks.flatMap(({ href }) => {
        const element = document.getElementById(href.slice(1));
        return element ? [{ href, top: element.offsetTop }] : [];
      }).reverse();
      bottom = document.documentElement.scrollHeight - window.innerHeight - 10;
      handleScroll();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(document.querySelector('main'));
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const close = () => setIsMobileMenuOpen(false);
    const onKey = event => {
      if (event.key === 'Escape') {
        close();
        document.getElementById('menu-toggle')?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 80rem)');
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  const handleNavLinkClick = (href) => {
    setActiveSection(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-[70] bg-[#f8faf3] transition-shadow duration-200',
        (isScrolled || isMobileMenuOpen) && 'shadow-sm'
      )}
    >
      <div className="max-w-7xl mx-auto h-16 xl:h-20 px-5 sm:px-10 flex items-center justify-between">
        <a href="#home" onClick={() => handleNavLinkClick('#home')} className="flex items-center gap-2 group">
          <div className="relative h-12 xl:h-14 flex items-center justify-center transition-all duration-500 group-hover:scale-105">
            <img 
              src="/martbusy-logo.webp"
              alt="MartBusy Logo" 
              width="56" height="56"
              className="h-full w-auto object-contain drop-shadow-sm"
            />
          </div>
          <span className="text-2xl font-black font-display tracking-tight text-slate-900 leading-none">
            Mart<span className="text-emerald-600">Busy</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  'relative text-sm font-semibold transition-colors duration-300 py-1.5 px-1',
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-slate-900'
                )}
                onClick={() => handleNavLinkClick(link.href)}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavBorder"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Product Portals CTA */}
        <div className="hidden xl:flex items-center gap-2.5">
          <a
            href={ECOMMERCE_URLS.clientEcommerce.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-bold text-slate-700 bg-transparent border border-emerald-900/25 hover:border-emerald-300 hover:text-emerald-700 transition-all shadow-xs"
          >
            <Store className="w-3.5 h-3.5 text-emerald-600" />
            {ECOMMERCE_URLS.clientEcommerce.label}
          </a>
          <a
            href={ECOMMERCE_URLS.adminEcommerce.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-bold text-white bg-[#073c32] hover:bg-emerald-700 transition-all shadow-sm"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
            {ECOMMERCE_URLS.adminEcommerce.label}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          id="menu-toggle"
          aria-controls="mobile-navigation"
          className="xl:hidden text-slate-800 p-2.5 rounded-xl hover:bg-slate-100/80 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation"
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 bg-slate-950/35 xl:hidden"
        />
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain left-0 right-0 bg-white border-y xl:hidden shadow-xl"
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'text-base font-semibold transition-all duration-200 py-2.5 px-4 rounded-xl block',
                      isActive ? 'text-primary bg-emerald-50/60' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    )}
                    onClick={() => handleNavLinkClick(link.href)}
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
                <a
                  href={ECOMMERCE_URLS.clientEcommerce.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 min-h-11 py-2 px-1 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200"
                >
                  <Store className="w-3.5 h-3.5 text-emerald-600" />
                  {ECOMMERCE_URLS.clientEcommerce.label}
                  <ExternalLink className="hidden sm:block w-3 h-3 text-slate-400" />
                </a>
                <a
                  href={ECOMMERCE_URLS.adminEcommerce.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 min-h-11 py-2 px-1 rounded-xl text-xs font-bold text-white bg-[#073c32]"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
                  {ECOMMERCE_URLS.adminEcommerce.label}
                  <ExternalLink className="hidden sm:block w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
