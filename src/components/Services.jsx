import { ArrowRight, ChartNoAxesCombined, Headset, Store } from 'lucide-react';

const services = [
  {
    title: 'Custom storefronts',
    icon: Store,
    description: 'Organize products by category and show customers their own prices and available stock from BUSY.',
    color: 'bg-[#d9f1e4]',
  },
  {
    title: 'Sales analytics',
    icon: ChartNoAxesCombined,
    description: 'Track orders and compare product sales to see what sells best and what to restock.',
    color: 'bg-[#f8f4e9]',
  },
  {
    title: '24/7 support',
    icon: Headset,
    description: 'Get help with store setup, catalog updates and order syncing whenever your team needs it.',
    color: 'bg-[#d8edfa]',
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-[#073c32] text-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="flex flex-wrap gap-6 items-end justify-between mb-9">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#b9ed95] mb-4">
              <span className="w-8 h-0.5 bg-current" /> Services
            </p>
            <h2 id="services-title" className="text-3xl lg:text-5xl font-display font-extrabold tracking-tight">
              From store setup to <span className="editorial-accent text-[#c4f399]">daily sales</span>
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-3 rounded-full px-5 py-3.5 font-bold text-sm bg-[#b9f580] text-[#073c32] hover:bg-[#d0ffa6] transition-colors">
            Talk to our team <ArrowRight size={18} />
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {services.map(({ title, icon: Icon, description, color }) => (
            <article key={title} className={color + ' rounded-3xl p-6 lg:p-8 text-[#073c32]'}>
              <div className="grid place-items-center size-12 rounded-2xl bg-[#073c32] text-[#b9f580] mb-5">
                <Icon aria-hidden="true" size={25} />
              </div>
              <h3 className="text-xl lg:text-2xl font-display font-bold tracking-tight">{title}</h3>
              <p className="mt-3 text-sm lg:text-base leading-relaxed text-slate-700">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
