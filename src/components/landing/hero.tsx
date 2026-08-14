'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';
import WhatsAppIcon from '@/components/icons/whatsapp-icon';
import { Award, Utensils, Sparkles } from 'lucide-react';

const heroImages = [
  { src: '/fedi1.jpeg', alt: 'Riziki Caterers Outdoor Catering Feast', hint: 'outdoor banquet buffet' },
  { src: '/fedi2.jpeg', alt: 'Delicious Catering Setup and Food Service', hint: 'catering food presentation' },
  { src: '/fedi3.jpeg', alt: 'Gourmet Dish Presentation and Catering', hint: 'plated dish catering' },
  { src: '/fedi4.jpeg', alt: 'Event Guests and Banquet Buffet Line', hint: 'event dining banquet' },
  { src: '/fedi5.jpeg', alt: 'Catering Team and Food Preparation', hint: 'catering hospitality team' },
  { src: '/fedi6.jpeg', alt: 'Grand Event Catering and Food Warmers', hint: 'banquet warmers food' },
  { src: '/food1.jpg', alt: 'A delicious spread of catered food', hint: 'catering spread' },
];

const Hero = () => {
  const plugin = React.useRef(Autoplay({ delay: 4500, stopOnInteraction: true }));

  return (
    <section id="home" className="relative min-h-[580px] h-[88vh] max-h-[860px] w-full py-0 overflow-hidden">
      {/* Background Image Carousel - Crystal Clear High-Definition */}
      <Carousel
        plugins={[plugin.current]}
        className="absolute inset-0 z-0 h-full w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-full">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative h-[88vh] min-h-[580px] max-h-[860px] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  quality={95}
                  sizes="100vw"
                  className="object-cover object-center"
                  data-ai-hint={image.hint}
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Crystal Clear Light Vignette Overlay - Keeps photo vivid while ensuring high text legibility */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Full-width Screen Content - No Max Width Container Constraint */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 lg:px-16 text-center text-white">
        <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight w-full drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          Delicious Moments, Unforgettable Events
        </h1>

        <p className="mt-4 sm:mt-6 w-full max-w-5xl font-body text-base sm:text-lg md:text-2xl lg:text-3xl text-neutral-100 font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] leading-relaxed">
          Experience gourmet culinary excellence with Riziki Caterers. Authentic African delicacies, Swahili feasts, and continental banquets crafted for your special day.
        </p>

        {/* Responsive CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-13 px-8 text-base sm:text-lg font-bold shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform"
          >
            <Link href="#contact">Book Your Event</Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto h-13 px-8 text-base sm:text-lg font-bold bg-white/20 hover:bg-white/30 text-white border-white/60 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform gap-2.5"
          >
            <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-6 w-6" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>

        {/* Full-width Features Row */}
        <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-6 w-full text-xs sm:text-base font-semibold">
          <div className="flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-4 py-2 border border-white/20 shadow-md">
            <Award className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 shrink-0" />
            <span>Top-Rated Quality</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-4 py-2 border border-white/20 shadow-md">
            <Utensils className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400 shrink-0" />
            <span>Custom Event Menus</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-4 py-2 border border-white/20 shadow-md">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
            <span>All Event Sizes & Celebrations</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
