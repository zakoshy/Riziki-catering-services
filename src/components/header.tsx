'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import WhatsAppIcon from './icons/whatsapp-icon';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#menu', label: 'Menu Highlights' },
  { href: '#gallery', label: 'Photo Gallery' },
  { href: '#testimonials', label: 'Client Reviews' },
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

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    // Smooth scroll to section after closing menu
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled || isOpen
            ? 'bg-background/98 shadow-md backdrop-blur-md border-b border-border/80'
            : 'bg-background/90 backdrop-blur-sm'
        }`}
      >
        <div className="container mx-auto flex h-16 sm:h-20 items-center justify-between px-3 sm:px-6">
          <Link
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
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
                Jogoo, Kisii County
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Quick Action Buttons */}
          <div className="hidden lg:flex shrink-0 items-center gap-3">
            <Button asChild size="sm" variant="outline" className="gap-2">
              <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </Button>
            <Button asChild size="sm">
              <a href="#contact">Book Event</a>
            </Button>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button asChild size="sm" className="h-9 px-3 text-xs font-semibold shadow-sm">
              <a href="#contact" onClick={() => setIsOpen(false)}>
                Book Now
              </a>
            </Button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-input bg-card hover:bg-accent text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label={isOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5 text-primary" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Full Dropdown with Backdrop */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-16 sm:top-20 z-50 flex flex-col justify-between bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="w-full bg-background border-b shadow-2xl overflow-y-auto max-h-[85vh] p-4 sm:p-6 space-y-4 animate-in slide-in-from-top-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col space-y-1 divide-y divide-border/40">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="px-3 py-3 rounded-lg text-base font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </nav>

            {/* Quick Contact Action CTAs */}
            <div className="pt-3 border-t space-y-2.5">
              <Button
                onClick={() => handleLinkClick('#contact')}
                className="w-full justify-center gap-2 h-11 text-sm font-bold shadow-md"
                variant="default"
              >
                <MessageSquare className="h-4 w-4" />
                Book Event Online & Get Quote
              </Button>
              <Button
                asChild
                className="w-full justify-center gap-2 h-11 bg-[#25D366] text-white hover:bg-[#20bd5a] text-sm font-bold shadow-md"
                variant="secondary"
              >
                <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp (0797119986)
                </a>
              </Button>
              <div className="pt-2 text-center text-xs text-muted-foreground flex flex-col items-center justify-center gap-1">
                <div className="flex items-center gap-1.5 font-medium text-foreground">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <a href="tel:+254797119986" className="hover:underline">0797119986</a>
                  <span>/</span>
                  <a href="tel:0712311141" className="hover:underline">0712311141</a>
                </div>
                <div className="text-[11px] text-muted-foreground">Director & CEO: Ferdnant Sasati</div>
              </div>
            </div>
          </div>
          {/* Dimmed backdrop area that closes the menu on tap */}
          <div className="flex-1" onClick={() => setIsOpen(false)} />
        </div>
      )}
    </>
  );
};

export default Header;
