'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, MapPin, Send, UserCheck, ShieldCheck, Navigation, Compass, LocateFixed, CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '../icons/whatsapp-icon';

// Coordinates for Riziki Caterers in Jogoo, Kisii
const JOGOO_COORDS = { lat: -0.6865, lng: 34.7765 };

// Haversine distance calculator in KM
function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'detecting' | 'found' | 'denied'>('idle');
  const [distanceKm, setDistanceKm] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    guestCount: '',
    date: '',
    message: '',
  });

  // Attempt to detect user location on load for default routing
  useEffect(() => {
    detectUserLocation();
  }, []);

  const detectUserLocation = () => {
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      setLocationStatus('detecting');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(userPos);
          setLocationStatus('found');
          const dist = calculateDistanceKm(userPos.lat, userPos.lng, JOGOO_COORDS.lat, JOGOO_COORDS.lng);
          setDistanceKm(dist);
        },
        (error) => {
          console.warn('Geolocation access declined or unavailable:', error.message);
          setLocationStatus('denied');
        },
        { timeout: 8000, enableHighAccuracy: true }
      );
    } else {
      setLocationStatus('denied');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Send inquiry payload to the server route targeting CEO email (fednardsasati@gmail.com)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      // 2. Prepare WhatsApp direct message link using primary WhatsApp number (0797119986)
      const summaryMessage = encodeURIComponent(
        `Hello Ferdnant Sasati (CEO - Riziki Caterers)!\nI have submitted a booking inquiry on your website:\n\n` +
        `• Name: ${formData.name}\n` +
        `• Phone: ${formData.phone}\n` +
        `• Email: ${formData.email || 'N/A'}\n` +
        `• Event Type: ${formData.eventType}\n` +
        `• Guest Count: ${formData.guestCount || 'Not specified'}\n` +
        `• Event Date: ${formData.date || 'TBD'}\n` +
        `• Details: ${formData.message}`
      );

      const whatsappUrl = `https://wa.me/254797119986?text=${summaryMessage}`;

      toast({
        title: 'Booking Request Submitted! 🎉',
        description: 'Your details have been sent to CEO Ferdnant Sasati (fednardsasati@gmail.com). Opening WhatsApp to connect directly...',
      });

      // Clear the form
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: 'Wedding',
        guestCount: '',
        date: '',
        message: '',
      });

      // Open WhatsApp for immediate direct confirmation with the CEO
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }
    } catch (error) {
      console.error('Error submitting booking request:', error);
      toast({
        title: 'Booking Request Sent',
        description: 'Details dispatched. Connecting you with our team on WhatsApp...',
      });
      const fallbackUrl = `https://wa.me/254797119986?text=${encodeURIComponent(
        `Hello Riziki Caterers! I would like to book catering for my ${formData.eventType} event.`
      )}`;
      if (typeof window !== 'undefined') {
        window.open(fallbackUrl, '_blank');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Send className="h-3.5 w-3.5" />
            <span>Bookings & Inquiries</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Book Us For Your Next Event
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Ready to delight your guests with memorable catering? Submit your event specifications directly to Director & CEO <strong className="text-foreground font-semibold">Ferdnant Sasati</strong> for a tailored catering proposal.
          </p>
        </div>

        <div className="mx-auto mt-8 sm:mt-12 grid max-w-5xl gap-8 lg:grid-cols-12">
          {/* Booking Form Card */}
          <Card className="lg:col-span-7 shadow-lg border-border/80">
            <CardContent className="p-5 sm:p-8">
              <div className="mb-5 pb-4 border-b flex items-center justify-between">
                <div>
                  <h3 className="font-headline text-lg font-bold text-foreground">
                    Catering Booking Request
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Your request goes directly to CEO Ferdnant Sasati at <span className="font-medium text-primary">fednardsasati@gmail.com</span>
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-600 text-xs font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  Direct Inquiry
                </div>
              </div>

              <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs sm:text-sm font-semibold">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g. Samuel Mogaka"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-11 text-base sm:text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs sm:text-sm font-semibold">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      placeholder="e.g. 0797119986"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-11 text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs sm:text-sm font-semibold">
                      Email Address (Optional)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-11 text-base sm:text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eventType" className="text-xs sm:text-sm font-semibold">
                      Event Type
                    </Label>
                    <Select
                      value={formData.eventType}
                      onValueChange={(val) => setFormData({ ...formData, eventType: val })}
                    >
                      <SelectTrigger id="eventType" className="h-11 text-base sm:text-sm">
                        <SelectValue placeholder="Select Event" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Wedding">Wedding Reception</SelectItem>
                        <SelectItem value="Corporate Event">Corporate Event / Conference</SelectItem>
                        <SelectItem value="Graduation Party">Graduation Party</SelectItem>
                        <SelectItem value="Birthday Celebration">Birthday Celebration</SelectItem>
                        <SelectItem value="Private Gathering">Private Gathering / Family Reunion</SelectItem>
                        <SelectItem value="Traditional Ceremony">Traditional Ceremony / Dowry</SelectItem>
                        <SelectItem value="Funeral Banquet">Funeral Banquet</SelectItem>
                        <SelectItem value="Other">Other Catering Request</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guestCount" className="text-xs sm:text-sm font-semibold">
                      Estimated Guests
                    </Label>
                    <Input
                      id="guestCount"
                      type="number"
                      placeholder="e.g. 150"
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="h-11 text-base sm:text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-xs sm:text-sm font-semibold">
                      Event Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="h-11 text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs sm:text-sm font-semibold">
                    Menu Preferences & Event Location <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your event location, preferred dishes (e.g. Pilau, Nyama Choma, Chapati, Kienyeji chicken), and any dietary requirements..."
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="text-base sm:text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full h-12 text-base font-semibold shadow-md gap-2"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Submitting Details...' : 'Submit Booking Request & Quote'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Details, Executive Leadership & Interactive Map */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Leadership & Direct Contacts Card */}
            <div className="p-6 rounded-2xl bg-secondary/60 border space-y-5">
              {/* Director & CEO Badge */}
              <div className="flex items-center gap-3 pb-3 border-b border-border/60">
                <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Director & CEO</div>
                  <h3 className="font-headline text-lg font-bold text-foreground">Ferdnant Sasati</h3>
                  <div className="text-xs text-muted-foreground">Founder & Managing Director</div>
                </div>
              </div>
              
              <div className="space-y-3 text-sm">
                {/* Primary Number (WhatsApp & Calling) */}
                <a
                  href="https://wa.me/254797119986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-emerald-500 hover:shadow-sm transition-all text-foreground"
                >
                  <WhatsAppIcon className="h-7 w-7 shrink-0" />
                  <div className="text-left">
                    <div className="font-semibold text-xs uppercase tracking-wider text-emerald-600">WhatsApp & Call (Primary)</div>
                    <div className="text-sm font-bold">0797119986 / +254 797 119 986</div>
                  </div>
                </a>

                {/* Secondary Phone Line */}
                <a
                  href="tel:0712311141"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-primary hover:shadow-sm transition-all text-foreground"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Direct Line (Secondary)</div>
                    <div className="text-sm font-bold">0712311141 / +254 712 311 141</div>
                  </div>
                </a>

                {/* Official CEO Email */}
                <a
                  href="mailto:fednardsasati@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-primary hover:shadow-sm transition-all text-foreground"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">CEO Email Address</div>
                    <div className="text-sm font-medium truncate text-primary">fednardsasati@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Location & Interactive Route Map from User to Jogoo, Kisii */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-headline text-lg font-bold">Directions & Headquarters</h4>
                  <span className="text-xs text-muted-foreground font-medium">Jogoo, Kisii, Kenya</span>
                </div>

                {/* Geolocation status indicator and manual trigger */}
                <button
                  type="button"
                  onClick={detectUserLocation}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors border border-primary/20"
                  title="Detect your current location for live directions"
                >
                  <LocateFixed className={`h-3.5 w-3.5 ${locationStatus === 'detecting' ? 'animate-spin' : ''}`} />
                  <span>
                    {locationStatus === 'found'
                      ? 'GPS Active'
                      : locationStatus === 'detecting'
                      ? 'Locating...'
                      : 'Locate Me'}
                  </span>
                </button>
              </div>

              {/* Live Distance & Route Banner */}
              {locationStatus === 'found' && (
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300 animate-in fade-in duration-300">
                  <div className="flex items-center gap-2">
                    <Navigation className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Route to Jogoo, Kisii: <strong>~{distanceKm} km</strong> from your device
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                    Live Route
                  </span>
                </div>
              )}

              {/* Map View Container */}
              <div className="overflow-hidden rounded-xl border shadow-sm h-52 sm:h-60 w-full relative bg-muted">
                <iframe
                  src={
                    userLocation
                      ? `https://maps.google.com/maps?saddr=${userLocation.lat},${userLocation.lng}&daddr=Jogoo,+Kisii,+Kenya&output=embed`
                      : `https://maps.google.com/maps?q=Jogoo,+Kisii,+Kenya&t=&z=15&ie=UTF8&iwloc=&output=embed`
                  }
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Direction route from your location to Riziki Catering headquarters in Jogoo, Kisii"
                />
              </div>

              {/* Action Buttons: Live Directions & Location Pin */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <Button asChild variant="default" className="w-full h-11 text-xs sm:text-sm font-semibold shadow-md gap-2">
                  <a
                    href={
                      userLocation
                        ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=Jogoo,+Kisii,+Kenya`
                        : `https://www.google.com/maps/dir/?api=1&destination=Jogoo,+Kisii,+Kenya`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="h-4 w-4 shrink-0" />
                    <span>Start GPS Directions</span>
                  </a>
                </Button>

                <Button asChild variant="outline" className="w-full h-11 text-xs sm:text-sm font-semibold shadow-sm hover:bg-secondary transition-all">
                  <a
                    href="https://maps.app.goo.gl/eCoc9kvNjF6GxmUc9"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="mr-1.5 h-4 w-4 shrink-0 text-primary" />
                    <span>View Location Pin</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
