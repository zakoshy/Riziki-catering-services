'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "../icons/whatsapp-icon";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    toast({
      title: "Booking Request Sent!",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Book Us For Your Next Event</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions or ready to book? Fill out the form below or contact us directly. We can&apos;t wait to hear from you.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+254 797 119 986" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Event Details</Label>
                  <Textarea id="message" placeholder="Tell us about your event (type, date, number of guests, etc.)" required />
                </div>
                <Button type="submit" className="w-full">Send Booking Request</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="font-headline text-2xl font-bold">Contact Information</h3>
              <div className="space-y-2 text-muted-foreground">
                <a href="tel:+254797119986" className="flex items-center gap-2 transition-colors hover:text-primary">
                  <Phone className="h-5 w-5" />
                  <span>+254 797 119 986</span>
                </a>
                <a href="mailto:booking@riziki.co.ke" className="flex items-center gap-2 transition-colors hover:text-primary">
                  <Mail className="h-5 w-5" />
                  <span>booking@riziki.co.ke</span>
                </a>
                <a href="https://wa.me/254797119986" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-primary">
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Chat with us on WhatsApp</span>
                </a>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline text-2xl font-bold">Our Location</h3>
              <p className="text-muted-foreground">Kisii Town, Kisii County, Kenya</p>
              <div className="overflow-hidden rounded-lg border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63824.96549247116!2d34.7434550410495!3d-0.6800722238383856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182b3be1c70e2b2d%3A0xf0971553198c614b!2sKisii!5e0!3m2!1sen!2ske!4v1716901842859!5m2!1sen!2ske"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Riziki Catering Location"
                ></iframe>
              </div>
              <Button asChild variant="outline" className="w-full">
                <a href="https://www.google.com/maps/dir/?api=1&destination=Kisii" target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-5 w-5" />
                  Get Directions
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
