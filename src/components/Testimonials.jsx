import Image from "next/image";

const testimonials = [
  { id: 1, name: "Sarah Johnson", role: "Food Critic", image: "https://randomuser.me/api/portraits/women/1.jpg", text: "Absolutely phenomenal! The attention to detail, the burst of flavors, and the impeccable service make Flavor Haven my top recommendation.", rating: 5 },
  { id: 2, name: "Michael Chen", role: "Regular Customer", image: "https://randomuser.me/api/portraits/men/2.jpg", text: "Best dining experience in town! The ribeye steak was cooked to perfection, and the ambiance is perfect for date nights.", rating: 5 },
  { id: 3, name: "Emily Rodriguez", role: "Food Blogger", image: "https://randomuser.me/api/portraits/women/3.jpg", text: "I've tried many restaurants, but Flavor Haven stands out. Their truffle arancini and tiramisu are to die for!", rating: 5 },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-amber-50">
      <div className="container-custom">
        <h2 className="section-title">What Our Guests Say</h2>
        <p className="section-subtitle">Don't just take our word for it - here's what our lovely customers have to say.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="flex space-x-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{t.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="48px" />
                </div>
                <div><h4 className="font-bold">{t.name}</h4><p className="text-sm text-gray-500">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;