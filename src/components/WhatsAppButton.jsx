import { useInView } from 'framer-motion';
import { ECOMMERCE_URLS } from '../config/links';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppButton({ footerRef }) {
  const footerVisible = useInView(footerRef);
  if (footerVisible) return null;

  const message = encodeURIComponent("Hello MartBusy! I'm interested in your e-commerce services.");
  return (
    <a
      href={ECOMMERCE_URLS.company.whatsapp + '?text=' + message}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MartBusy on WhatsApp"
      title="Chat on WhatsApp"
      className="whatsapp-button fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] size-12 sm:size-14 grid place-items-center rounded-full bg-[#25d366] text-white ring-2 ring-white shadow-lg shadow-black/20 hover:scale-105 transition-transform focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
    >
      <WhatsAppIcon className="size-7 sm:size-8" />
    </a>
  );
}
