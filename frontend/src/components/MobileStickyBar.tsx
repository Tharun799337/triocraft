import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { SITE_PHONE_TEL, SITE_WHATSAPP } from '../config/site';

export const MobileStickyBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-forest-deep/95 backdrop-blur-md border-t border-linen/10 px-2 py-2 flex items-center justify-around gap-1.5">
      <a
        href={`tel:${SITE_PHONE_TEL}`}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-linen/10 text-linen text-xs font-semibold hover:bg-linen/20 focus:outline-none focus:ring-2 focus:ring-sage transition-colors"
      >
        <Phone className="w-4 h-4 text-sand" />
        <span>Call</span>
      </a>
      <a
        href={SITE_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-sage-ink text-linen text-xs font-semibold hover:bg-sage-ink focus:outline-none focus:ring-2 focus:ring-sage transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/contact"
        className="flex-[1.3] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-gradient-to-r from-sage-ink to-clay-ink text-linen text-xs font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-clay transition-opacity"
      >
        <FileText className="w-4 h-4" />
        <span>Get a Free Quote</span>
      </Link>
    </div>
  );
};
