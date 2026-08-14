'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const heroImages = [
  { src: '/riziki0.jpg', alt: 'A delicious spread of catered food', hint: 'catering spread' },
  { src: '/riziki3.jpg', alt: 'A close-up of a plated meal', hint: 'plated meal' },
  { src: '/riziki4.jpg', alt: 'Guests enjoying a catered event', hint: 'event guests' },
];

const Hero = () => {
  const plugin = React.useRef(Autoplay({ delay: 4000, stopOnInteraction: true }));

  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full py-0">
      <Carousel
        plugins={[plugin.current]}
        className="absolute inset-0 z-0 h-full w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {heroImages.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[80vh] min-h-[600px] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  data-ai-hint={image.hint}
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div className="container relative z-20 mx-auto flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
          Delicious Moments, Unforgettable Events
        </h1>
        <p className="mt-4 max-w-2xl font-body text-lg md:text-xl">
          Experience the taste of excellence with Riziki Catering. We bring passion, flavor, and professional service to every event in Kisii County and beyond.
        </p>
        <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="#contact">Book Us Now</Link>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
