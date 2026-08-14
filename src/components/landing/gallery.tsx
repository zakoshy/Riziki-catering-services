'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, ChevronDown, ChevronUp, Eye } from 'lucide-react';

const allGalleryImages = [
  { src: '/fedi1.jpeg', alt: 'Grand Outdoor Catering Banquet', hint: 'outdoor banquet buffet', label: 'Grand Outdoor Feast' },
  { src: '/fedi2.jpeg', alt: 'Catering Buffet Presentation and Delicacies', hint: 'buffet spread', label: 'Buffet Setup & Plating' },
  { src: '/fedi3.jpeg', alt: 'Specialty African and Continental Dish Plating', hint: 'plated gourmet food', label: 'Culinary Specialties' },
  { src: '/fedi4.jpeg', alt: 'Guests Enjoying Catered Meal', hint: 'event guests dining', label: 'Memorable Banquets' },
  { src: '/fedi5.jpeg', alt: 'Professional Riziki Catering Hospitality Team', hint: 'catering team hospitality', label: 'Hospitality Crew' },
  { src: '/fedi6.jpeg', alt: 'Chafing Dishes and Hot Food Warmers', hint: 'food warmers chafing', label: 'Chafing Warmers Line' },
  { src: '/fedi7.jpeg', alt: 'Fresh Ingredients and Kitchen Preparation', hint: 'kitchen preparation', label: 'Fresh Gourmet Prep' },
  { src: '/fedi8.jpeg', alt: 'Wedding Reception Catering Setup', hint: 'wedding catering', label: 'Wedding Banquet' },
  { src: '/fedi9.jpeg', alt: 'Authentic Kenyan Meat & BBQ Specialties', hint: 'nyama choma barbecue', label: 'Live BBQ & Grills' },
  { src: '/fedi10.jpeg', alt: 'Corporate Event Catering Spread', hint: 'corporate catering', label: 'Corporate Gala Spread' },
  { src: '/fedi11.jpeg', alt: 'Traditional Celebration Catering Feast', hint: 'traditional event catering', label: 'Traditional Celebrations' },
  { src: '/fedi12.jpeg', alt: 'Banquet Table Arrangement and Dining', hint: 'dining table arrangement', label: 'Banquet Dining Elegance' },
  { src: '/fedi13.jpeg', alt: 'Gourmet Desserts and Side Accompaniments', hint: 'catering accompaniments', label: 'Side Dishes & Accompaniments' },
  { src: '/riziki1.jpg', alt: 'Plated Catering Dish Presentation', hint: 'plated dish', label: 'Buffet Main Course' },
  { src: '/osho1.jpg', alt: 'Buffet spread for outdoor event', hint: 'buffet spread', label: 'Outdoor Banquet' },
  { src: '/osho2.jpg', alt: 'Catering staff serving food to guests', hint: 'serving food', label: 'Professional Hospitality' },
  { src: '/food1.jpg', alt: 'Delicious Kenyan delicacy showcase', hint: 'kenyan food', label: 'Signature Dishes' },
  { src: '/riziki0.jpg', alt: 'Delicious spread of catered food', hint: 'catering spread', label: 'Grand Event Setup' },
  { src: '/riziki3.jpg', alt: 'Close-up of freshly prepared gourmet meal', hint: 'plated meal', label: 'Gourmet Plating' },
  { src: '/riziki4.jpg', alt: 'Guests dining at an event', hint: 'event guests', label: 'Happy Guests' },
  { src: '/IMG-20250815-WA0013.jpg', alt: 'Catering preparation and event service', hint: 'event service', label: 'Event Preparation' },
  { src: '/IMG-20250815-WA0016.jpg', alt: 'Buffet display with food warmers', hint: 'buffet line', label: 'Chafing Dish Setup' },
  { src: '/IMG-20250815-WA0020.jpg', alt: 'Catering service team at event', hint: 'catering staff', label: 'Banquet Service Team' },
  { src: '/IMG-20250815-WA0021.jpg', alt: 'Outdoor catering tent dining area', hint: 'catering event', label: 'Event Dining Setup' },
];

const INITIAL_VISIBLE_IMAGES = 6;

const Gallery = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<null | typeof allGalleryImages[0]>(null);

  const displayedImages = showAll ? allGalleryImages : allGalleryImages.slice(0, INITIAL_VISIBLE_IMAGES);

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Camera className="h-3.5 w-3.5" />
            <span>Event Portfolio</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Our Photo Gallery
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            A glimpse into the delicious moments and memorable celebrations we&apos;ve had the privilege of catering across Kenya.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mx-auto mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {displayedImages.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedPhoto(image)}
              className="group relative overflow-hidden rounded-xl bg-muted aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300 ring-1 ring-border/50 cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={image.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span className="text-white text-xs sm:text-sm font-semibold tracking-wide">
                  {image.label}
                </span>
                <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <Eye className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Button */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <Button
            onClick={() => setShowAll(!showAll)}
            variant="outline"
            size="lg"
            className="min-w-[180px] gap-2 shadow-sm font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            {showAll ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Show Fewer Photos
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                View All Photos
              </>
            )}
          </Button>
        </div>

        {/* Lightbox / Modal for High-Res Photo View */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-4 flex items-center justify-between bg-neutral-900/90 text-white">
                <div>
                  <h4 className="font-bold text-sm sm:text-base">{selectedPhoto.label}</h4>
                  <p className="text-xs text-neutral-400">{selectedPhoto.alt}</p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setSelectedPhoto(null)}
                  className="h-8 px-3 text-xs"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
