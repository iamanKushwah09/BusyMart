import React from 'react';
import { motion } from 'framer-motion';
import {
  Store,
  LayoutDashboard,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ShoppingCart,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { ECOMMERCE_URLS } from '../config/links';

const clientHighlights = [
  'Real-time BUSY stock & customer-wise pricing',
  'Fast product search, filters & category browsing',
  'GST-ready cart, checkout & order history',
  'Mobile-first storefront for B2B & B2C buyers',
];

const adminHighlights = [
  'Two-way automatic sync with BUSY accounting',
  'Order approval workflow & dispatch management',
  'Salesman GPS tracking, routes & collections',
  'Ledger ageing, vendor & BI sales analytics',
];

const ProductShowcase = () => {
  return (
    <section id="platforms" className="py-14 md:py-16 relative overflow-hidden bg-[#f8f4e9]">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-emerald-200/80 shadow-xs text-xs font-bold uppercase tracking-wider text-emerald-700 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            MartBusy platforms
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-900 tracking-tight mb-4">
            One store, <span className="editorial-accent text-emerald-800">two portals</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Shop online or manage orders and inventory from the admin panel.
          </p>
        </motion.div>

        {/* Two Portal Cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Client E-Commerce Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-[2rem] p-5 sm:p-8 md:p-10 border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-emerald-100/60 hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                  <Store className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  {ECOMMERCE_URLS.clientEcommerce.badge}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-black font-display text-slate-900 mb-3">
                {ECOMMERCE_URLS.clientEcommerce.label}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-7">
                A sleek, high-speed online storefront engineered for your customers and dealers to browse catalogs, check live stock, and place orders effortlessly.
              </p>

              <ul className="space-y-3 mb-8">
                {clientHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-500 break-all">
                {ECOMMERCE_URLS.clientEcommerce.url}
              </span>
              <a
                href={ECOMMERCE_URLS.clientEcommerce.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200/70 shrink-0"
              >
                Open Online Store
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Admin E-Commerce Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative bg-[#073c32] rounded-[2rem] p-5 sm:p-8 md:p-10 border border-emerald-900 shadow-xl hover:shadow-2xl hover:shadow-slate-900/25 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <LayoutDashboard className="w-7 h-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold border border-white/15">
                  <BarChart3 className="w-3.5 h-3.5" />
                  {ECOMMERCE_URLS.adminEcommerce.badge}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-black font-display text-white mb-3">
                {ECOMMERCE_URLS.adminEcommerce.label}
              </h3>
              <p className="text-slate-300 leading-relaxed mb-7">
                Complete command center for business owners &amp; operations teams—manage inventory, approvals, field sales, and real-time BUSY sync from one dashboard.
              </p>

              <ul className="space-y-3 mb-8">
                {adminHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-300 break-all">
                {ECOMMERCE_URLS.adminEcommerce.url}
              </span>
              <a
                href={ECOMMERCE_URLS.adminEcommerce.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-emerald-50 transition-all shadow-lg shrink-0"
              >
                Open Admin Panel
                <ExternalLink className="w-4 h-4 text-emerald-600" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Enterprise Trust Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Powered by {ECOMMERCE_URLS.company.name}
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>Real-Time BUSY ERP Sync</span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>Enterprise-Grade Security &amp; GST Compliance</span>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
