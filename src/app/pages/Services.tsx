import { motion } from "framer-motion";
import { Palette, Scissors, Sparkles, Star, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export function Services() {
  const categories = [
    {
      icon: Palette,
      title: "Makeup Services",
      services: [
        { name: "Bridal Makeup", price: "KSH 15,000", duration: "3 hours" },
        { name: "Special Event Makeup", price: "KSH 7,000", duration: "90 min" },
        { name: "Natural Glam", price: "KSH 5,000", duration: "60 min" },
        { name: "Photoshoot Makeup", price: "KSH 8,500", duration: "2 hours" },
        { name: "Makeup Lesson (1-on-1)", price: "KSH 10,000", duration: "2 hours" },
      ],
    },
    {
      icon: Scissors,
      title: "Hair Services",
      services: [
        { name: "Haircut & Style", price: "KSH 4,500", duration: "90 min" },
        { name: "Color Treatment", price: "KSH 10,000", duration: "3 hours" },
        { name: "Balayage/Highlights", price: "KSH 12,000", duration: "4 hours" },
        { name: "Keratin Treatment", price: "KSH 15,000", duration: "3 hours" },
        { name: "Updo Styling", price: "KSH 5,000", duration: "90 min" },
        { name: "Blowout", price: "KSH 3,000", duration: "45 min" },
      ],
    },
    {
      icon: Sparkles,
      title: "Nail Services",
      services: [
        { name: "Classic Manicure", price: "KSH 2,500", duration: "45 min" },
        { name: "Gel Manicure", price: "KSH 3,500", duration: "60 min" },
        { name: "Luxury Spa Pedicure", price: "KSH 4,000", duration: "75 min" },
        { name: "Gel Pedicure", price: "KSH 4,500", duration: "90 min" },
        { name: "Nail Art (per nail)", price: "KSH 500+", duration: "varies" },
        { name: "Acrylic Full Set", price: "KSH 4,000", duration: "2 hours" },
      ],
    },
    {
      icon: Star,
      title: "Barber Services",
      services: [
        { name: "Men's Haircut", price: "KSH 2,500", duration: "45 min" },
        { name: "Beard Trim & Shape", price: "KSH 1,500", duration: "30 min" },
        { name: "Hot Towel Shave", price: "KSH 2,800", duration: "45 min" },
        { name: "Haircut + Beard Package", price: "KSH 3,800", duration: "75 min" },
      ],
    },
  ];

  const packages = [
    {
      name: "Bridal Package",
      description: "Complete bridal beauty experience including trial session",
      price: "KSH 45,000",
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
      price: "KSH 18,000/mo",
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
      price: "KSH 25,000",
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
      {/* Hero Section with Background Image */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/contact-hero.png"
            alt="Luxury Beauty Services"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1920&h=600&fit=crop";
            }}
          />
          {/* Dark Overlay for better text visibility */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6 text-white">Our Services</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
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
                  <div className="w-16 h-16 rounded-full bg-[#fdfaf7] flex items-center justify-center">
                    <category.icon className="w-8 h-8 text-[#c7a55b]" />
                  </div>
                  <h2 className="text-3xl text-[#1e1c1c]">{category.title}</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service, index) => (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="p-6 rounded-xl border border-gray-200 hover:border-[#c7a55b] hover:shadow-lg transition-all group bg-white"
                    >
                      <h3 className="text-xl font-semibold mb-2 text-[#1e1c1c]">{service.name}</h3>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-2xl text-[#c7a55b] font-bold">{service.price}</span>
                        <span className="text-sm text-gray-500">{service.duration}</span>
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
      <section className="py-24 bg-[#fdfaf7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-[#1e1c1c]">Signature Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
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
                className="p-8 rounded-2xl bg-white border-2 border-[#c7a55b]/20 hover:border-[#c7a55b] hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-semibold mb-3 text-[#1e1c1c]">{pkg.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{pkg.description}</p>
                <div className="text-4xl text-[#c7a55b] font-bold mb-8">{pkg.price}</div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#c7a55b]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-[#c7a55b]" />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="block w-full text-center px-6 py-3 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all"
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
              <div className="w-16 h-16 rounded-full bg-[#fdfaf7] flex items-center justify-center mb-6">
                <ShoppingBag className="w-8 h-8 text-[#c7a55b]" />
              </div>
              <h2 className="text-4xl mb-6 text-[#1e1c1c]">Premium Products</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Take the luxury home with our curated selection of professional-grade cosmetics and skincare products. All products used in our salon are available for purchase.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#c7a55b]" />
                  <span className="text-gray-700">Professional makeup brands</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#c7a55b]" />
                  <span className="text-gray-700">Premium hair care products</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#c7a55b]" />
                  <span className="text-gray-700">Luxury skincare essentials</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#c7a55b]" />
                  <span className="text-gray-700">Exclusive nail care collections</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 border-2 border-[#c7a55b] text-[#c7a55b] rounded-full hover:bg-[#c7a55b] hover:text-white transition-all"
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
                  <div key={index} className="aspect-square rounded-2xl overflow-hidden bg-[#fdfaf7]">
                    <img 
                      src={src} 
                      alt={`Product ${index + 1}`} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#fde6e3] to-[#fdfaf7]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-[#1e1c1c]">Ready to Book?</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Schedule your appointment and experience the Kensal Luxe Beauty difference
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all hover:scale-105 shadow-md"
            >
              Book Your Appointment
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}