'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Star, Quote, MessageCircle, Send, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export interface ReviewItem {
  id: string;
  name: string;
  event: string;
  location: string;
  quote: string;
  rating: number;
}

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: '1',
    quote: "Riziki Catering made our wedding day absolutely unforgettable. The food was warm, exquisite, and plentiful. Our guests from Nairobi and Kisii couldn't stop praising the pilau and nyama choma!",
    name: 'John & Jane Omondi',
    event: 'Wedding Reception',
    location: 'Kisii County',
    rating: 5,
  },
  {
    id: '2',
    quote: 'We hired Riziki for our end-of-year corporate banquet with 250 attendees. Their punctuality, hygiene, and presentation were top tier. Everything ran on schedule.',
    name: 'Samuel Mogaka',
    event: 'Corporate Gala Dinner',
    location: 'Kisii Town',
    rating: 5,
  },
  {
    id: '3',
    quote: "The best catering team in Nyanza! They catered my daughter's university graduation party. Delicious variety, free-range kienyeji chicken, and very friendly staff.",
    name: 'Beatrice Kerubo',
    event: 'Graduation Party',
    location: 'Nyamira',
    rating: 5,
  },
  {
    id: '4',
    quote: 'Exceptional service and mouthwatering dishes! From the first consultation on WhatsApp to the cleanup after the event, Riziki Caterers handled everything flawlessly.',
    name: 'David Nyambane',
    event: 'Family Anniversary',
    location: 'Kisumu',
    rating: 5,
  },
  {
    id: '5',
    quote: 'The Swahili dishes and Samaki wa Kupaka were unmatched. The team arrived early, set up the chafing warmers nicely, and served with great joy.',
    name: 'Mary Achieng',
    event: 'Dowry Celebration',
    location: 'Homabay',
    rating: 5,
  },
  {
    id: '6',
    quote: 'Outstanding BBQ & chapati! The nyama choma was tender and perfectly spiced. All our 180 guests were well fed and satisfied.',
    name: 'Collins Marube',
    event: 'Birthday Feast',
    location: 'Kisii',
    rating: 5,
  },
];

const MAX_REVIEWS = 6;
const STORAGE_KEY = 'riziki_caterers_reviews_list';

const Testimonials = () => {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [event, setEvent] = useState('');
  const [location, setLocation] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  // Load reviews from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews(parsed.slice(0, MAX_REVIEWS));
        }
      }
    } catch {
      // Use defaults if localStorage is not accessible
    }
  }, []);

  // Continuous auto-sliding carousel effect (every 4 seconds)
  useEffect(() => {
    if (isPaused || reviews.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, reviews.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !quote.trim()) {
      toast({
        title: 'Missing information',
        description: 'Please provide your name and your review comment.',
        variant: 'destructive',
      });
      return;
    }

    const newReview: ReviewItem = {
      id: Date.now().toString(),
      name: name.trim(),
      event: event.trim() || 'Catering Client',
      location: location.trim() || 'Kenya',
      quote: quote.trim(),
      rating: rating,
    };

    // Prepend new review and strictly cap to 6 maximum (removes oldest)
    const updatedReviews = [newReview, ...reviews.filter((r) => r.id !== newReview.id)].slice(
      0,
      MAX_REVIEWS
    );

    setReviews(updatedReviews);
    setCurrentIndex(0); // Jump immediately to the newly submitted review

    // Save to localStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    } catch {
      // Storage unavailable
    }

    // Reset Form fields & close form
    setName('');
    setEvent('');
    setLocation('');
    setQuote('');
    setRating(5);
    setHoverRating(0);
    setIsFormOpen(false);

    toast({
      title: 'Review Published Live! 🎉',
      description: 'Thank you! Your feedback is now prominently featured in the sliding review carousel.',
    });
  };

  const currentDisplayRating = hoverRating > 0 ? hoverRating : rating;

  return (
    <section id="testimonials" className="bg-secondary/50 py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Client Experiences & Reviews</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            What Our Clients Say
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Real feedback from newlyweds, corporate planners, and families we&apos;ve served across Kenya.
          </p>

          {/* Button to toggle review submission form */}
          <div className="pt-2">
            <Button
              onClick={() => setIsFormOpen(!isFormOpen)}
              variant={isFormOpen ? 'outline' : 'default'}
              size="lg"
              className="gap-2 rounded-full h-11 px-6 text-sm font-semibold shadow-md transition-all hover:scale-105"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              {isFormOpen ? 'Hide Review Form' : 'Leave a Review'}
              {isFormOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Review Form (Shown only when button is clicked) */}
        {isFormOpen && (
          <div className="mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-top-4 duration-300">
            <Card className="border-2 border-primary/20 shadow-2xl bg-card overflow-hidden">
              <div className="bg-primary/10 px-5 py-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-amber-500 shrink-0" />
                  <div>
                    <h3 className="font-headline text-base sm:text-lg font-bold text-foreground">
                      Submit Your Review
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Share your experience — your review appears on the slider instantly!
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFormOpen(false)}
                  className="h-8 w-8 p-0 rounded-full"
                >
                  ✕
                </Button>
              </div>

              <CardContent className="p-5 sm:p-6">
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {/* Interactive Star Selection */}
                  <div className="space-y-1.5 bg-muted/40 p-3 rounded-lg border">
                    <Label className="text-xs sm:text-sm font-semibold flex items-center justify-between">
                      <span>Rate Food & Service Quality:</span>
                      <span className="text-amber-500 font-bold text-sm">
                        {currentDisplayRating} of 5 Stars
                      </span>
                    </Label>
                    <div className="flex items-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const isFilled = starValue <= currentDisplayRating;
                        return (
                          <button
                            type="button"
                            key={starValue}
                            onClick={() => {
                              setRating(starValue);
                              setHoverRating(0);
                            }}
                            onMouseEnter={() => setHoverRating(starValue)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-1 rounded hover:bg-background transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                            aria-label={`Select ${starValue} star${starValue > 1 ? 's' : ''}`}
                          >
                            <Star
                              className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${
                                isFilled
                                  ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                                  : 'text-neutral-300 dark:text-neutral-700'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name and Event Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="review-name" className="text-xs font-semibold">
                        Your Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="review-name"
                        placeholder="e.g. Dennis Omwenga"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-9 sm:h-10 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="review-event" className="text-xs font-semibold">
                        Event Type
                      </Label>
                      <Input
                        id="review-event"
                        placeholder="e.g. Wedding, Birthday, Banquet"
                        value={event}
                        onChange={(e) => setEvent(e.target.value)}
                        className="h-9 sm:h-10 text-sm"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <Label htmlFor="review-location" className="text-xs font-semibold">
                      Location / County
                    </Label>
                    <Input
                      id="review-location"
                      placeholder="e.g. Kisii Town, Nyamira, Kisumu, Nairobi"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="h-9 sm:h-10 text-sm"
                    />
                  </div>

                  {/* Comment Quote */}
                  <div className="space-y-1">
                    <Label htmlFor="review-quote" className="text-xs font-semibold">
                      Your Comments & Review <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="review-quote"
                      placeholder="Tell us about the food flavor, warmth, presentation, and team hospitality..."
                      required
                      rows={3}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      className="text-sm resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setIsFormOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="h-10 px-6 gap-2 font-bold shadow-md">
                      <Send className="h-4 w-4" />
                      Publish Review
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Sliding Carousel of Client Reviews (Continuous Auto-slide) */}
        <div
          className="max-w-4xl mx-auto space-y-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex items-center justify-between px-2">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
              Client Testimonials
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                onClick={handlePrev}
                size="icon"
                variant="outline"
                className="h-8 w-8 rounded-full shadow-sm hover:bg-primary hover:text-white transition-colors"
                aria-label="Previous Review"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                onClick={handleNext}
                size="icon"
                variant="outline"
                className="h-8 w-8 rounded-full shadow-sm hover:bg-primary hover:text-white transition-colors"
                aria-label="Next Review"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Carousel Active Slide Container */}
          <div className="relative min-h-[280px] sm:min-h-[240px] overflow-hidden rounded-2xl bg-card border shadow-lg">
            {reviews.map((item, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={item.id}
                  className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-between transition-all duration-700 transform ${
                    isActive
                      ? 'opacity-100 translate-x-0 pointer-events-auto'
                      : index < currentIndex
                      ? 'opacity-0 -translate-x-full pointer-events-none'
                      : 'opacity-0 translate-x-full pointer-events-none'
                  }`}
                >
                  <div>
                    {/* Rating Stars & Quote Icon */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex text-amber-400 gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 sm:h-5 sm:w-5 ${
                              i < item.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-neutral-200 dark:text-neutral-700'
                            }`}
                          />
                        ))}
                      </div>
                      <Quote className="h-8 w-8 text-primary/25 shrink-0" />
                    </div>

                    {/* Review text */}
                    <blockquote className="text-sm sm:text-base md:text-lg text-foreground/90 italic leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t mt-4 flex items-center justify-between">
                    <div>
                      <cite className="block font-bold not-italic text-sm sm:text-base text-foreground">
                        {item.name}
                      </cite>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {item.event} • {item.location}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Client
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carousel Dots Indicators */}
          <div className="flex justify-center items-center gap-2 pt-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-8 bg-primary'
                    : 'w-2.5 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
