import { motion } from "framer-motion";
import { Heart, Star, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Every client receives tailored attention and customized beauty solutions",
    },
    {
      icon: Star,
      title: "Excellence",
      description: "Uncompromising standards in service, products, and results",
    },
    {
      icon: Award,
      title: "Expertise",
      description: "Certified professionals with years of specialized training",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building lasting relationships with clients who become family",
    },
  ];

  const team = [
    {
      name: "Pius Mutumiria",
      role: "Founder & Lead Stylist",
      image: "/images/team/pius.jpg",  // ← FIXED: removed extra quotes
      bio: "Experienced in luxury beauty and salon management",
    },
    {
      name: "Victoria Gakenia",
      role: "Makeup Artist",
      image: "/images/team/victoria-gakenia.jpg",    // ← FIXED: clean string
      bio: "Certified makeup artist specializing in bridal and editorial looks",
    },
    {
      name: "Purity Gatwiri",
      role: "Hair Colorist",
      image: "/images/team/purity.jpg",    // ← FIXED: clean string
      bio: "Master colorist with expertise in balayage and color correction",
    },
    {
      name: "Wilson Kanake",
      role: "Master Barber",
      image: "/images/team/wilson.jpg",       // ← FIXED: clean string
      bio: "Precision cuts and traditional barbering techniques",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/about-hero.jpg"
            alt="About Kensal Luxe Beauty"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/1920x1080?text=Hero+Image";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl text-white mb-6 tracking-tight">Our Story</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Where passion for beauty meets exceptional service
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl mb-6">Our Mission</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2026, Kensal Luxe Beauty was born from a vision to create a sanctuary where beauty meets artistry. We believe that every person deserves to feel confident and beautiful in their own skin.
                </p>
                <p>
                  Our mission is to elevate the beauty experience through personalized service, expert craftsmanship, and the finest products available. We don't just provide services—we create transformations that enhance your natural beauty and boost your confidence.
                </p>
                <p>
                  From the moment you step through our doors, you become part of the Kensal Luxe Beauty family. We're committed to making every visit a luxurious escape from the everyday, where you can relax, rejuvenate, and rediscover your radiance.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#fdfaf7]">
                <img
                  src="/images/interior/salon-interior.jpg"
                  alt="Kensal Luxe Beauty interior"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/800x1000?text=Interior+Image";
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#fdfaf7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-[#fdfaf7] flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-[#c7a55b]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to your beauty journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-[#fdfaf7]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/400x400?text=Team+Member";
                    }}
                  />
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-[#c7a55b] mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gradient-to-br from-[#fde6e3] to-[#fdfaf7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: "8+", label: "Years Experience" },
              { number: "10K+", label: "Happy Clients" },
              { number: "15+", label: "Expert Staff" },
              { number: "4.9", label: "Average Rating" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl mb-3 text-[#c7a55b] font-bold">{stat.number}</div>
                <p className="text-gray-700">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">Experience the Difference</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of satisfied clients who trust Kensal Luxe Beauty with their beauty needs
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all hover:scale-105"
            >
              Book Your Visit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}