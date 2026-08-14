'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import WhatsAppIcon from '../icons/whatsapp-icon';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    guestCount: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Construct WhatsApp message URL for direct instant booking
    const summaryMessage = encodeURIComponent(
      `Hello Riziki Caterers! I would like to book catering services:\n\n` +
      `• Name: ${formData.name}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Email: ${formData.email || 'N/A'}\n` +
      `• Event Type: ${formData.eventType}\n` +
      `• Guest Count: ${formData.guestCount || 'Not specified'}\n` +
      `• Event Date: ${formData.date || 'TBD'}\n` +
      `• Details: ${formData.message}`
    );

    const targetUrl = `https://wa.me/254797119986?text=${summaryMessage}`;

    toast({
      title: 'Booking Inquiry Ready!',
      description: 'Redirecting to WhatsApp to finalize your menu quote with the Riziki team...',
    });

    if (typeof window !== 'undefined') {
      window.open(targetUrl, '_blank');
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Send className="h-3.5 w-3.5" />
            <span>Bookings & Inquiries</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Book Us For Your Next Event
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Ready to delight your guests with memorable catering? Fill out the form below or chat directly on WhatsApp for an instant customized proposal.
          </p>
        </div>

        <div className="mx-auto mt-8 sm:mt-12 grid max-w-5xl gap-8 lg:grid-cols-12">
          {/* Booking Form Card */}
          <Card className="lg:col-span-7 shadow-lg border-border/80">
            <CardContent className="p-5 sm:p-8">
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
                      Phone / WhatsApp Number <span className="text-destructive">*</span>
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

                <Button type="submit" size="lg" className="w-full h-12 text-base font-semibold shadow-md gap-2">
                  <Send className="h-4 w-4" />
                  Submit Booking Request & Quote
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Details & Interactive Map */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="p-6 rounded-2xl bg-secondary/60 border space-y-5">
              <h3 className="font-headline text-xl font-bold text-foreground">Direct Contacts</h3>
              
              <div className="space-y-3.5 text-sm">
                <a
                  href="https://wa.me/254797119986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-emerald-500 hover:shadow-sm transition-all text-foreground"
                >
                  <WhatsAppIcon className="h-7 w-7 shrink-0" />
                  <div className="text-left">
                    <div className="font-semibold text-xs uppercase tracking-wider text-emerald-600">WhatsApp Desk</div>
                    <div className="text-sm font-medium">+254 797 119 986</div>
                  </div>
                </a>

                <a
                  href="tel:+254797119986"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-primary hover:shadow-sm transition-all text-foreground"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Call Directly</div>
                    <div className="text-sm font-medium">+254 797 119 986</div>
                  </div>
                </a>

                <a
                  href="mailto:zakayooshome254@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border hover:border-primary hover:shadow-sm transition-all text-foreground"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                    <div className="text-sm font-medium truncate">zakayooshome254@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Location & Google Map */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-headline text-lg font-bold">Headquarters</h4>
                <span className="text-xs text-muted-foreground">Kisii Town, Kenya</span>
              </div>
              <div className="overflow-hidden rounded-xl border shadow-sm h-48 sm:h-52 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63824.96549247116!2d34.7434550410495!3d-0.6800722238383856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182b3be1c70e2b2d%3A0xf0971553198c614b!2sKisii!5e0!3m2!1sen!2ske!4v1716901842859!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Riziki Catering Location in Kisii"
                />
              </div>
              <Button asChild variant="outline" className="w-full h-10 text-xs sm:text-sm">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Kisii"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Get Google Maps Directions
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
