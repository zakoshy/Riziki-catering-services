import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import WhatsAppIcon from './icons/whatsapp-icon';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-200 border-t border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Company Brand Column */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/logo.jpg"
                alt="Riziki Caterers"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/40"
              />
              <span className="font-headline text-xl font-bold text-white">Riziki Caterers</span>
            </Link>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Kisii County&apos;s premier outside catering service. Crafting unforgettable wedding banquets, corporate dining, and authentic African delicacies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-headline text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
              <li><Link href="#home" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Catering Services</Link></li>
              <li><Link href="#menu" className="hover:text-primary transition-colors">Menu Highlights</Link></li>
              <li><Link href="#gallery" className="hover:text-primary transition-colors">Event Gallery</Link></li>
              <li><Link href="#testimonials" className="hover:text-primary transition-colors">Client Reviews</Link></li>
            </ul>
          </div>

          {/* Catering Services */}
          <div className="space-y-3">
            <h4 className="font-headline text-sm font-bold text-white uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
              <li>Wedding Receptions</li>
              <li>Corporate Banquets</li>
              <li>Graduation Feasts</li>
              <li>Birthday Celebrations</li>
              <li>Traditional Dowry Ceremonies</li>
              <li>Live BBQ & Nyama Choma</li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="space-y-3">
            <h4 className="font-headline text-sm font-bold text-white uppercase tracking-wider">Get in Touch</h4>
            <div className="space-y-2 text-xs sm:text-sm text-neutral-400">
              <a href="tel:+254797119986" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+254 797 119 986</span>
              </a>
              <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp Booking</span>
              </a>
              <a href="mailto:zakayooshome254@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="truncate">zakayooshome254@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 text-neutral-400 pt-1">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Kisii Town, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Riziki Caterers. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with pride for memorable moments</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
