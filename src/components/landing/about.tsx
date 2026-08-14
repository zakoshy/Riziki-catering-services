import Image from 'next/image';
import { CheckCircle2, Award, Users, HeartHandshake } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Culinary Mastery',
    desc: 'Passionate chefs with years of expertise in Kenyan and international cuisine.',
  },
  {
    icon: Users,
    title: 'Professional Service',
    desc: 'Courteous, well-trained waitstaff ensuring smooth banquet hospitality.',
  },
  {
    icon: HeartHandshake,
    title: 'Tailored Packages',
    desc: 'Customized menus tailored to your guest count, budget, and dietary preferences.',
  },
];

const About = () => {
  return (
    <section id="about" className="bg-secondary/60 py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:gap-14 lg:grid-cols-2">
          {/* Text Content */}
          <div className="space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>About Riziki Caterers</span>
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Our Story of Passion, Flavor & Impeccable Hospitality
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Riziki Catering was born from a deep-rooted love for exceptional food and the joy of bringing communities together. Founded in the heart of Kisii County, we have grown into one of Western Kenya&apos;s most reputable catering brands.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              From intimate family celebrations to grand high-profile weddings and corporate banquets, we take pride in using only the freshest locally sourced ingredients, authentic spices, and flawless event coordination.
            </p>

            {/* Highlights List */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex sm:flex-col items-start gap-3 sm:gap-2 p-3.5 rounded-xl bg-background shadow-sm border">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-foreground">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Showcase */}
          <div className="flex justify-center w-full">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <Image
                src="/food1.jpg"
                alt="Riziki Caterers Delicious Food Showcase"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint="kenyan food presentation"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-background/90 backdrop-blur-md p-3 rounded-xl border shadow-lg flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  Serving Kisii, Nyamira, Kisumu & Nationwide Events
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
