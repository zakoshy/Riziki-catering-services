import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Our Story of Passion and Flavor
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Riziki Catering was born from a deep-rooted love for food and the joy of bringing people together. Founded in the heart of Kisii County, we have grown into a premier catering service known for our commitment to quality, creativity, and impeccable service. Our journey is one of community, culture, and the continuous pursuit of culinary excellence.
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We believe every event is a unique story waiting to be told, and our mission is to make your special moments deliciously memorable. From intimate family gatherings to large corporate functions, our team pours their heart into every dish, ensuring an experience that delights the senses and warms the soul.
            </p>
          </div>
          <div className="flex justify-center">
            <Image
              src="/food1.jpg"
              alt="A delicious dish from Riziki Catering"
              width={600}
              height={600}
              className="overflow-hidden rounded-xl object-cover shadow-xl"
              data-ai-hint="kenyan food"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
