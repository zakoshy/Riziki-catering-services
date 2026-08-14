import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Heart, Briefcase, Cake, GraduationCap, Users, Star } from 'lucide-react';

const services = [
  {
    icon: <Heart className="h-10 w-10 text-primary" />,
    title: 'Weddings',
    description: 'Creating magical culinary experiences for your most special day.',
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: 'Corporate Events',
    description: 'Professional and polished catering to impress your clients and colleagues.',
  },
  {
    icon: <Cake className="h-10 w-10 text-primary" />,
    title: 'Birthday Parties',
    description: 'Fun, festive, and flavorful food for birthday celebrations of all ages.',
  },
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: 'Graduations',
    description: 'Celebrate academic achievements with a feast worthy of the occasion.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Private Gatherings',
    description: 'Customized menus for your private dinners, family reunions, and more.',
  },
  {
    icon: <Star className="h-10 w-10 text-primary" />,
    title: 'All Types of Events',
    description: 'No matter the occasion, we provide exceptional catering to make it memorable.',
  },
];

const Services = () => {
  return (
    <section id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Catering Services</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We cater to a wide range of events with tailored menus and professional service to make your occasion a success.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="items-center text-center">
                {service.icon}
                <CardTitle className="font-headline text-2xl pt-4">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
