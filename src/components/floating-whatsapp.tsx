'use client';

import React from 'react';
import WhatsAppIcon from '@/components/icons/whatsapp-icon';

export default function FloatingWhatsApp() {
  const phoneNumber = '254797119986';
  const defaultMessage = encodeURIComponent(
    'Hello Riziki Caterers! I would like to inquire about your catering services and make a booking for an upcoming event.'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Riziki Caterers CEO & Team on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Radar/Pulse rings */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 fill-current relative z-10" />
      </a>

      {/* Floating tooltip badge */}
      <div className="hidden sm:block absolute right-full mr-3.5 bg-neutral-900/90 backdrop-blur-sm text-white text-xs font-medium py-1.5 px-3 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        💬 Chat with CEO on WhatsApp
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-neutral-900/90 rotate-45" />
      </div>
    </div>
  );
}
