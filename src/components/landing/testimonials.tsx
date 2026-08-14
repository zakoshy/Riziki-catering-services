'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    quote: "Riziki Catering made our wedding day absolutely perfect. The food was divine, and the service was flawless. Our guests are still talking about it!",
    name: 'John & Jane Omondi',
    location: 'Kisii County',
  },
  {
    quote: "We hired Riziki for our annual corporate event, and they exceeded all expectations. Professional, punctual, and the food was a massive hit. Highly recommended.",
    name: 'Samuel Mogaka, CEO TechSolutions',
    location: 'Kisii Town',
  },
  {
    quote: "The best catering service in the region! They handled my daughter's graduation party, and everything was fantastic from start to finish. Thank you, Riziki!",
    name: 'Beatrice Kerubo',
    location: 'Nyamira',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are proud to have served so many wonderful clients across Kisii County and beyond. Here&apos;s what some of them have to say.
          </p>
        </div>
        <div className="mt-12 flex justify-center">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-sm md:max-w-xl lg:max-w-3xl"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/1">
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <blockquote className="text-lg italic text-foreground">
                          &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>
                        <cite className="mt-4 block font-bold not-italic text-primary">
                          - {testimonial.name}
                        </cite>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
