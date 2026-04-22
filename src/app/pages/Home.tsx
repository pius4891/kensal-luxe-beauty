import { Link } from "react-router";
import { motion } from "motion/react";
import { Sparkles, Scissors, Palette, ShoppingBag } from "lucide-react";

export function Home() {
  const services = [
    {
      icon: Palette,
      title: "Makeup Artistry",
      description: "Professional makeup for any occasion, from natural to glamorous",
    },
    {
      icon: Scissors,
      title: "Hair Styling",
      description: "Expert cuts, color, and styling for every hair type",
    },
    {
      icon: Sparkles,
      title: "Nail Art",
      description: "Manicures, pedicures, and custom nail designs",
    },
    {
      icon: ShoppingBag,
      title: "Premium Products",
      description: "Curated selection of luxury cosmetics and skincare",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      service: "Bridal Makeup",
      text: "Absolutely stunning work! I felt like a princess on my wedding day.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      name: "Emily Chen",
      service: "Hair Transformation",
      text: "Best salon experience ever. They truly understand what I want.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    {
      name: "Maya Patel",
      service: "Nail Art",
      text: "The attention to detail is incredible. My nails have never looked better!",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-5rem)] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1741544486206-83ad2cf88c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Luxury beauty salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl text-white mb-6 tracking-tight"
            >
              Elevate Your
              <span className="block text-[var(--blush-pink)]">Natural Beauty</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Expert beauty services and premium cosmetics in a luxurious setting
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="px-8 py-4 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all hover:scale-105"
              >
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full hover:bg-white/20 transition-all"
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive beauty solutions tailored to enhance your unique features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-[var(--nude)] hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[var(--gold)]"
              >
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6 group-hover:bg-[var(--gold)] transition-colors">
                  <service.icon className="w-7 h-7 text-[var(--gold)] group-hover:text-white transition-colors" />
                </div>
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-block px-8 py-3 border-2 border-[var(--gold)] text-[var(--gold)] rounded-full hover:bg-[var(--gold)] hover:text-white transition-all"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-[var(--soft-white)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Gallery</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Witness the transformations and artistry that define our work
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1772322586754-34c9e6f5be6f?w=600&h=800&fit=crop",
              "https://images.unsplash.com/photo-1719421951845-75f223b614df?w=600&h=800&fit=crop",
              "https://images.unsplash.com/photo-1762745103094-6760fab8eb50?w=600&h=800&fit=crop",
              "https://images.unsplash.com/photo-1761931403667-a6753db21f32?w=600&h=800&fit=crop",
              "https://images.unsplash.com/photo-1741544486129-956dec7c89ee?w=600&h=800&fit=crop",
              "https://images.unsplash.com/photo-1772322586785-3a34772cbc61?w=600&h=800&fit=crop",
            ].map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer"
              >
                <img
                  src={src}
                  alt={`Gallery item ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-block px-8 py-3 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Client Love</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from those who trust us with their beauty journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-[var(--nude)]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p className="text-sm text-[var(--gold)]">{testimonial.service}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic leading-relaxed">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[var(--blush-pink)] to-[var(--nude)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">Ready to Transform?</h2>
            <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
              Book your appointment today and experience the art of beauty
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all hover:scale-105"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
