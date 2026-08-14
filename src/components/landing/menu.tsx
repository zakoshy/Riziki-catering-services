import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const menuItems = [
  {
    name: 'Pilau ya Kuku',
    description: 'Aromatic spiced rice cooked with tender chicken, a true coastal classic.',
  },
  {
    name: 'Nyama Choma Platter',
    description: 'Succulent grilled goat meat, served with kachumbari salad and ugali.',
  },
  {
    name: 'Chapati & Beef Stew',
    description: 'Soft, flaky flatbread paired with a rich and hearty slow-cooked beef stew.',
  },
  {
    name: 'Samaki wa Kupaka',
    description: 'Grilled fish smothered in a creamy, tangy coconut and tamarind sauce.',
  },
  {
    name: 'Mukimo & Kienyeji Chicken',
    description: 'Traditional mashed potatoes with maize and greens, served with free-range chicken.',
  },
  {
    name: 'Githeri Special',
    description: 'A hearty mix of maize and beans, elevated with fresh vegetables and spices.',
  },
];

const Menu = () => {
  return (
    <section id="menu" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Menu Highlights</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A taste of our most beloved dishes, crafted with fresh, local ingredients and a passion for flavor.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <Card key={item.name} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
