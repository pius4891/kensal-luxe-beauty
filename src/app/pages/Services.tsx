import { motion } from "motion/react";
import { Palette, Scissors, Sparkles, Star, ShoppingBag } from "lucide-react";
import { Link } from "react-router";

export function Services() {
  const categories = [
    {
      icon: Palette,
      title: "Makeup Services",
      services: [
        { name: "Bridal Makeup", price: "$250", duration: "3 hours" },
        { name: "Special Event Makeup", price: "$120", duration: "90 min" },
        { name: "Natural Glam", price: "$80", duration: "60 min" },
        { name: "Photoshoot Makeup", price: "$150", duration: "2 hours" },
        { name: "Makeup Lesson (1-on-1)", price: "$200", duration: "2 hours" },
      ],
    },
    {
      icon: Scissors,
      title: "Hair Services",
      services: [
        { name: "Haircut & Style", price: "$85", duration: "90 min" },
        { name: "Color Treatment", price: "$180", duration: "3 hours" },
        { name: "Balayage/Highlights", price: "$220", duration: "4 hours" },
        { name: "Keratin Treatment", price: "$300", duration: "3 hours" },
        { name: "Updo Styling", price: "$95", duration: "90 min" },
        { name: "Blowout", price: "$55", duration: "45 min" },
      ],
    },
    {
      icon: Sparkles,
      title: "Nail Services",
      services: [
        { name: "Classic Manicure", price: "$40", duration: "45 min" },
        { name: "Gel Manicure", price: "$60", duration: "60 min" },
        { name: "Luxury Spa Pedicure", price: "$75", duration: "75 min" },
        { name: "Gel Pedicure", price: "$85", duration: "90 min" },
        { name: "Nail Art (per nail)", price: "$10+", duration: "varies" },
        { name: "Acrylic Full Set", price: "$70", duration: "2 hours" },
      ],
    },
    {
      icon: Star,
      title: "Barber Services",
      services: [
        { name: "Men's Haircut", price: "$45", duration: "45 min" },
        { name: "Beard Trim & Shape", price: "$30", duration: "30 min" },
        { name: "Hot Towel Shave", price: "$50", duration: "45 min" },
        { name: "Haircut + Beard Package", price: "$70", duration: "75 min" },
      ],
    },
  ];

  const packages = [
    {
      name: "Bridal Package",
      description: "Complete bridal beauty experience including trial session",
      price: "$750",
      features: [
        "Bridal makeup consultation & trial",
        "Wedding day makeup & hair",
        "Touch-up kit",
        "Champagne & refreshments",
        "Priority booking",
      ],
    },
    {
      name: "Glow Up Package",
      description: "Monthly beauty maintenance to keep you looking your best",
      price: "$320/mo",
      features: [
        "Monthly haircut & style",
        "Gel manicure",
        "Gel pedicure",
        "20% off additional services",
        "Flexible appointment scheduling",
      ],
    },
    {
      name: "VIP Experience",
      description: "Luxury pampering session for special occasions",
      price: "$450",
      features: [
        "Hair styling or treatment",
        "Professional makeup",
        "Luxury manicure & pedicure",
        "Private suite",
        "Complimentary beverages",
      ],
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-[var(--nude)] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Expert beauty treatments designed to enhance your natural elegance
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-16">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-[var(--nude)] flex items-center justify-center">
                    <category.icon className="w-8 h-8 text-[var(--gold)]" />
                  </div>
                  <h2 className="text-3xl">{category.title}</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service, index) => (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="p-6 rounded-xl border border-border hover:border-[var(--gold)] hover:shadow-lg transition-all group"
                    >
                      <h3 className="mb-2">{service.name}</h3>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-2xl text-[var(--gold)]">{service.price}</span>
                        <span className="text-sm text-muted-foreground">{service.duration}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-[var(--soft-white)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Signature Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Curated beauty experiences at exceptional value
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white border-2 border-[var(--gold)]/20 hover:border-[var(--gold)] hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl mb-3">{pkg.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{pkg.description}</p>
                <div className="text-4xl text-[var(--gold)] mb-8">{pkg.price}</div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[var(--gold)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="block w-full text-center px-6 py-3 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all"
                >
                  Book Package
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <div className="w-16 h-16 rounded-full bg-[var(--nude)] flex items-center justify-center mb-6">
                <ShoppingBag className="w-8 h-8 text-[var(--gold)]" />
              </div>
              <h2 className="text-4xl mb-6">Premium Products</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Take the luxury home with our curated selection of professional-grade cosmetics and skincare products. All products used in our salon are available for purchase.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  <span>Professional makeup brands</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  <span>Premium hair care products</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  <span>Luxury skincare essentials</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  <span>Exclusive nail care collections</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 border-2 border-[var(--gold)] text-[var(--gold)] rounded-full hover:bg-[var(--gold)] hover:text-white transition-all"
              >
                Inquire About Products
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  "https://images.unsplash.com/photo-1739980296455-3f8d6051ca20?w=400&h=400&fit=crop",
                  "https://images.unsplash.com/photo-1770981667079-d59bbacc0739?w=400&h=400&fit=crop",
                  "https://images.unsplash.com/photo-1773372238339-755a4024f01a?w=400&h=400&fit=crop",
                  "https://images.unsplash.com/photo-1768881187102-ca0131989c8a?w=400&h=400&fit=crop",
                ].map((src, index) => (
                  <div key={index} className="aspect-square rounded-2xl overflow-hidden">
                    <img src={src} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[var(--blush-pink)] to-[var(--nude)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">Ready to Book?</h2>
            <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
              Schedule your appointment and experience the Luxe Beauty difference
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all hover:scale-105"
            >
              Book Your Appointment
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
