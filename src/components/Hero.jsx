import WhatsAppIcon from './WhatsAppIcon';
import { ArrowRight, RefreshCw, Store, LayoutDashboard, ArrowUpRight } from 'lucide-react';
import merchant from '../assets/images/merchant-1160.webp';
import merchantSmall from '../assets/images/merchant-640.webp';
import { ECOMMERCE_URLS } from '../config/links';

const portals = [
  { ...ECOMMERCE_URLS.clientEcommerce, icon: Store },
  { ...ECOMMERCE_URLS.adminEcommerce, icon: LayoutDashboard },
];

export default function Hero() {
  const message = encodeURIComponent("Hello MartBusy! I'm interested in your services.");

  return (
    <section id="home" className="hero-bg pt-16 xl:pt-20 text-white">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 items-center gap-7 lg:gap-16 px-5 sm:px-10 py-8 sm:py-12 lg:py-[clamp(2.25rem,6vh,4rem)]">
        <div className="max-w-xl mx-auto lg:mx-0">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#b9ed95]">
            <span className="w-8 h-0.5 bg-current" />
            B2B &amp; B2C commerce
          </p>
          <h1 className="mt-4 sm:mt-6 text-[clamp(2.45rem,10.8vw,4.5rem)] lg:text-[clamp(3.25rem,min(5.4vw,9vh),4.6rem)] font-display font-bold tracking-[-0.035em] leading-[1.06]">
            Launch your<br />
            <span className="editorial-accent text-[#c4f399]">online store</span><br />
            with BUSY.
          </h1>
          <p className="mt-4 sm:mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#d0e6df]">
            Sell online with prices, inventory and orders synced directly to BUSY Accounting.
          </p>
          <div className="mt-5 sm:mt-7 flex flex-wrap gap-2 sm:gap-3 text-[13px] sm:text-sm font-bold">
            <a href="#platforms" className="flex flex-auto sm:flex-none items-center justify-center gap-3 px-3 sm:px-5 py-3.5 sm:py-3.5 rounded-full bg-[#c4f399] text-[#093d32] hover:bg-[#d0ffa6] transition-colors">
              Explore platforms <ArrowRight size={18} />
            </a>
            <a href={ECOMMERCE_URLS.company.whatsapp + '?text=' + message} target="_blank" rel="noopener noreferrer"
              className="flex flex-auto sm:flex-none items-center justify-center gap-2 px-3 sm:px-5 py-3.5 sm:py-3.5 rounded-full border border-white/40 hover:bg-white/10 transition-colors">
              <WhatsAppIcon size={20} /> WhatsApp
            </a>
          </div>
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {portals.map(({ label, url, icon: Icon }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-50 hover:text-[#b9f580]">
                <Icon size={16} /> {label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className="merchant-frame relative w-full max-w-xl mx-auto">
          <img
            src={merchant}
            srcSet={merchantSmall + ' 640w, ' + merchant + ' 1160w'}
            sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, (min-width: 640px) 576px, calc(100vw - 40px)"
            width="1160" height="1160" fetchPriority="high"
            alt="Store owner packing an online order at her laptop"
            className="relative w-full rounded-[1.75rem] rounded-tr-[25%] shadow-2xl shadow-black/20"
          />
          <div className="absolute bottom-4 left-3 lg:bottom-10 lg:-left-9 flex items-center gap-3 rounded-2xl bg-[#f9fff5] ring-1 ring-white/50 p-3 sm:p-4 pr-5 text-[#073c30] shadow-xl">
            <span className="grid place-items-center rounded-full size-10 bg-[#d5f6b6]"><RefreshCw size={20} /></span>
            <div>
              <p className="font-bold text-sm sm:text-base">BUSY Sync</p>
              <p className="text-xs text-emerald-900">Inventory &amp; orders</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
