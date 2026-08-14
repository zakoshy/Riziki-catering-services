'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const allGalleryImages = [
  // Prioritized images (not used in hero or about)
  { src: '/riziki1.jpg', alt: 'A close up of a plated dish', hint: 'plated dish' },
  { src: '/osho1.jpg', alt: 'A buffet spread for an event', hint: 'buffet spread' },
  { src: '/osho2.jpg', alt: 'Catering staff serving food', hint: 'serving food' },
  // Other images
  { src: '/food1.jpg', alt: 'A delicious Kenyan dish', hint: 'kenyan food' },
  { src: '/riziki0.jpg', alt: 'A delicious spread of catered food', hint: 'catering spread' },
  { src: '/riziki3.jpg', alt: 'A close-up of a plated meal', hint: 'plated meal' },
];

const INITIAL_VISIBLE_IMAGES = 6;

const Gallery = () => {
  const [visibleImages, setVisibleImages] = useState(INITIAL_VISIBLE_IMAGES);

  const showMoreImages = () => {
    setVisibleImages(allGalleryImages.length);
  };

  return (
    <section id="gallery">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Gallery</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A glimpse into the delicious moments and unforgettable events we&apos;ve had the pleasure of catering.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {allGalleryImages.slice(0, visibleImages).map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg">
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.hint}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
          ))}
        </div>
        {visibleImages < allGalleryImages.length && (
          <div className="mt-8 flex justify-center">
            <Button onClick={showMoreImages}>View More</Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
