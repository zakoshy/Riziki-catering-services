import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, UserCheck } from 'lucide-react';
import WhatsAppIcon from './icons/whatsapp-icon';
import { FacebookIcon, TikTokIcon, InstagramIcon } from './icons/social-icons';


export const SOCIAL_LINKS = {
  facebook: 'https://www.fb.com/l/6lp1kJRRR',
  instagram: 'https://www.instagram.com/sasatifednardriziki?utm_source=qr&igsh=MW83anhtbXZkcHpxaw==&igsi=MW83anhtbXZkcHpxaw==',
  tiktok: 'https://www.tiktok.com/@feddyrizikiceo?_r=1&_t=ZS-98w0B8U2LsF',
  whatsapp: 'https://wa.me/254797119986',
};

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
            <div className="pt-1 flex items-center gap-2 text-xs text-neutral-300">
              <UserCheck className="h-4 w-4 text-primary shrink-0" />
              <span>Director & CEO: <strong className="text-white font-semibold">Ferdnant Sasati</strong></span>
            </div>

            {/* Social Media Links (Facebook, Instagram, TikTok & WhatsApp) */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                Follow Us
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Riziki Caterers on Facebook"
                  className="h-9 w-9 rounded-full bg-neutral-800 hover:bg-[#1877F2] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-110"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Riziki Caterers on Instagram"
                  className="h-9 w-9 rounded-full bg-neutral-800 hover:bg-[#E4405F] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-110"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Riziki Caterers on TikTok"
                  className="h-9 w-9 rounded-full bg-neutral-800 hover:bg-neutral-950 text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm border border-neutral-700 hover:border-pink-500 hover:scale-110"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Riziki Caterers on WhatsApp"
                  className="h-9 w-9 rounded-full bg-neutral-800 hover:bg-[#25D366] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-110"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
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
            <div className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              {/* Primary Line & WhatsApp */}
              <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>0797119986 (WhatsApp)</span>
              </a>

              {/* Secondary Line */}
              <a href="tel:0712311141" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>0712311141 (Direct Line)</span>
              </a>

              {/* Email Address */}
              <a href="mailto:fednardsasati@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="truncate">fednardsasati@gmail.com</span>
              </a>

              <div className="flex items-center gap-2 text-neutral-400 pt-1">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Jogoo, Kisii, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Riziki Caterers. Under Leadership of Director Ferdnant Sasati.</p>
          <p className="flex items-center gap-1">
            <span>Jogoo, Kisii County • Kenya</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
