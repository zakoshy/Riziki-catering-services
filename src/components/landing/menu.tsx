import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Utensils, MessageSquare } from 'lucide-react';

const menuItems = [
  {
    name: 'Pilau ya Kuku Classic',
    category: 'Coastal Specialty',
    description: 'Fragrant Basmati rice slow-infused with whole cardamoms, cinnamon, cloves, and tender seasoned chicken.',
  },
  {
    name: 'Nyama Choma Platter',
    category: 'Kenyan Signature',
    description: 'Charcoal-grilled tender goat & beef meat served sizzling with freshly made kachumbari and hot ugali.',
  },
  {
    name: 'Chapati & Slow-Cooked Beef',
    category: 'Traditional Favorite',
    description: 'Layered, flaky soft chapatis served with rich, herb-garnished slow-simmered beef stew in thick tomato gravy.',
  },
  {
    name: 'Samaki wa Kupaka',
    category: 'Swahili Gourmet',
    description: 'Fresh whole fish grilled to perfection and smothered in a rich, tangy coconut milk and tamarind reduction.',
  },
  {
    name: 'Mukimo & Kienyeji Chicken',
    category: 'Authentic Heritage',
    description: 'Mashed potatoes with sweet pumpkin leaves and soft corn, paired with savory free-range organic chicken.',
  },
  {
    name: 'Continental Buffet & Salads',
    category: 'Executive Menu',
    description: 'Spiced herb roast potatoes, garden fresh Greek salads, buttered vegetables, and grilled chicken breast fillets.',
  },
];

const Menu = () => {
  return (
    <section id="menu" className="bg-secondary/50 py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Utensils className="h-3.5 w-3.5" />
            <span>Chef&apos;s Highlights</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Featured Culinary Delights
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            A preview of our most requested dishes. We customize each menu specifically for your guests&apos; tastes and event requirements.
          </p>
        </div>

        <div className="mx-auto mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <Card key={item.name} className="flex flex-col justify-between bg-card hover:shadow-lg transition-all duration-300">
              <CardHeader className="p-5 sm:p-6 pb-2">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="outline" className="text-[11px] font-medium bg-background">
                    {item.category}
                  </Badge>
                </div>
                <CardTitle className="font-headline text-xl sm:text-2xl">{item.name}</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground pt-1.5 leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-5 sm:p-6 pt-2" />
            </Card>
          ))}
        </div>

        {/* Custom Menu CTA */}
        <div className="mt-10 sm:mt-12 text-center p-6 sm:p-8 rounded-2xl bg-background border shadow-sm max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h3 className="font-headline text-lg sm:text-xl font-bold text-foreground">Looking for a custom event menu?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">We cater vegetarian, halal, diet-specific, and bespoke course spreads.</p>
          </div>
          <Button asChild className="shrink-0 gap-2 w-full sm:w-auto">
            <a href="https://wa.me/254797119986?text=Hello%20Riziki%20Caterers!%20I%20would%20like%20to%20request%20a%20custom%20menu%20proposal." target="_blank" rel="noopener noreferrer">
              <MessageSquare className="h-4 w-4" />
              Request Custom Menu
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
