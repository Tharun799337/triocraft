import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { SITE_PHONE_TEL, SITE_WHATSAPP } from '../config/site';

export const MobileStickyBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0A0A0C]/95 backdrop-blur-md border-t border-white/10 px-2 py-2 flex items-center justify-around gap-1.5">
      <a
        href={`tel:${SITE_PHONE_TEL}`}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-colors"
      >
        <Phone className="w-4 h-4 text-teal-400" />
        <span>Call</span>
      </a>
      <a
        href={SITE_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/contact"
        className="flex-[1.3] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-gradient-to-r from-teal-500 to-orange-500 text-white text-xs font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-opacity"
      >
        <FileText className="w-4 h-4" />
        <span>Get a Free Quote</span>
      </Link>
    </div>
  );
};
