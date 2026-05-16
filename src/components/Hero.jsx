import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Restaurant"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      <div className="relative z-10 text-center text-white px-4 animate-slide-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Welcome to <span className="text-amber-600">Flavor Haven</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Experience culinary excellence in every bite. Authentic flavors, warm ambiance, and unforgettable memories.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#menu" className="btn-primary inline-block">
            Explore Menu
          </a>
          <a href="#reservation" className="btn-secondary inline-block">
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;