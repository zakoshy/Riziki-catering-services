import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Heart, Briefcase, Cake, GraduationCap, Users, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: Heart,
    title: 'Weddings',
    description: 'Bespoke multi-course culinary experiences, buffet spreads, and beverage service for your most special day.',
    color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/40',
  },
  {
    icon: Briefcase,
    title: 'Corporate Events',
    description: 'Executive lunches, board meetings, conferences, and gala dinners delivered with corporate polish and punctuality.',
    color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40',
  },
  {
    icon: Cake,
    title: 'Birthday Parties',
    description: 'Fun, festive, and flavorful food stations and finger foods crafted for birthday celebrations of all ages.',
    color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40',
  },
  {
    icon: GraduationCap,
    title: 'Graduations',
    description: 'Celebrate hard-earned academic milestones with an authentic feast worthy of your family and friends.',
    color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40',
  },
  {
    icon: Users,
    title: 'Private Gatherings',
    description: 'Customized menus for family reunions, anniversaries, traditional ceremonies, and home dinners.',
    color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/40',
  },
  {
    icon: Sparkles,
    title: 'Custom Outside Catering',
    description: 'Mobile on-site catering setup with professional chefs, chafing dishes, and live grilling for any event size.',
    color: 'text-primary bg-primary/10',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <span>What We Offer</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Comprehensive Event Catering Services
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Tailored menus, fresh ingredients, and complete on-site coordination to make every event a resounding success.
          </p>
        </div>

        <div className="mx-auto mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl border-border/80"
            >
              <CardHeader className="p-5 sm:p-6 pb-2">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${service.color}`}>
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline text-xl sm:text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground pt-1 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-5 sm:p-6 pt-0 mt-auto">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary group-hover:underline pt-2"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
