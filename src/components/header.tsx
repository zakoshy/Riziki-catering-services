'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import WhatsAppIcon from './icons/whatsapp-icon';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact & Booking' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled ? 'bg-background/95 shadow-md backdrop-blur-md' : 'bg-background/90 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto flex h-16 sm:h-20 items-center justify-between px-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo.jpg"
            alt="Riziki Caterers Logo"
            width={48}
            height={48}
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover shadow-sm ring-2 ring-primary/20"
          />
          <div className="flex flex-col">
            <span className="font-headline text-lg sm:text-xl font-bold tracking-tight text-foreground leading-none">
              Riziki Caterers
            </span>
            <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wider uppercase font-medium">
              Kisii County, Kenya
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Quick Action Buttons */}
        <div className="hidden lg:flex shrink-0 items-center gap-3">
          <Button asChild size="sm" variant="outline" className="gap-2">
            <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="#contact">Book Event</Link>
          </Button>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="h-9 px-3 text-xs sm:text-sm">
            <Link href="#contact">Book Now</Link>
          </Button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label={isOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-20 z-50 bg-background/98 border-b shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-3 duration-200">
          <div className="container mx-auto px-4 py-6 space-y-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-4 py-3 rounded-lg text-base font-semibold text-foreground hover:bg-secondary hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-muted-foreground">→</span>
                </Link>
              ))}
            </nav>

            {/* Quick Contact Action CTAs */}
            <div className="pt-4 border-t space-y-2.5">
              <Button asChild className="w-full justify-center gap-2 h-11" variant="default">
                <Link href="#contact" onClick={handleLinkClick}>
                  <MessageSquare className="h-4 w-4" />
                  Book Event Online
                </Link>
              </Button>
              <Button
                asChild
                className="w-full justify-center gap-2 h-11 bg-[#25D366] text-white hover:bg-[#20bd5a]"
                variant="secondary"
              >
                <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <div className="pt-2 text-center text-xs text-muted-foreground flex flex-col items-center justify-center gap-1">
                <div className="flex items-center gap-1.5 font-medium">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <a href="tel:+254797119986" className="hover:underline">0797119986</a>
                  <span>/</span>
                  <a href="tel:0712311141" className="hover:underline">0712311141</a>
                </div>
                <div className="text-[11px] text-muted-foreground">Director & CEO: Ferdnant Sasati</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
