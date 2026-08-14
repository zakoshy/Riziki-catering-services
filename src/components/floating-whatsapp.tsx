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
    <aside
      aria-label="WhatsApp Quick Booking"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center group select-none"
    >
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book catering on WhatsApp"
        className="relative flex items-center gap-2.5 pl-2.5 pr-4 py-2 sm:pl-3 sm:pr-5 sm:py-2.5 rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_35px_rgba(37,211,102,0.65)] hover:bg-[#20bd5a] transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Soft Animated pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-md shrink-0 relative z-10" />

        {/* Distinctive Bold Label */}
        <span className="font-bold text-sm sm:text-base text-white tracking-wide whitespace-nowrap relative z-10 drop-shadow-sm">
          Book Now
        </span>
      </a>
    </aside>
  );
}
