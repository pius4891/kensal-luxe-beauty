import { motion } from "framer-motion";
import { useState } from "react";

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Work" },
    { id: "makeup", label: "Makeup" },
    { id: "hair", label: "Hair" },
    { id: "nails", label: "Nails" },
    { id: "bridal", label: "Bridal" },
  ];

  const galleryItems = [
    { category: "makeup", image: "https://images.unsplash.com/photo-1719421951845-75f223b614df?w=800&h=1000&fit=crop", alt: "Professional makeup artistry" },
    { category: "nails", image: "https://images.unsplash.com/photo-1772322586754-34c9e6f5be6f?w=800&h=1000&fit=crop", alt: "Elegant nail art" },
    { category: "hair", image: "https://images.unsplash.com/photo-1762745103094-6760fab8eb50?w=800&h=1000&fit=crop", alt: "Hair styling transformation" },
    { category: "makeup", image: "https://images.unsplash.com/photo-1741544486129-956dec7c89ee?w=800&h=1000&fit=crop", alt: "Makeup application" },
    { category: "hair", image: "https://images.unsplash.com/photo-1761931403667-a6753db21f32?w=800&h=1000&fit=crop", alt: "Barber styling services" },
    { category: "nails", image: "https://images.unsplash.com/photo-1772322586785-3a34772cbc61?w=800&h=1000&fit=crop", alt: "Manicure nail art" },
    { category: "bridal", image: "https://images.unsplash.com/photo-1618803210382-99dbc64f10e1?w=800&h=1000&fit=crop", alt: "Bridal makeup look" },
    { category: "nails", image: "https://images.unsplash.com/photo-1772322586634-9867476143b9?w=800&h=1000&fit=crop", alt: "Blue almond nails" },
    { category: "hair", image: "https://images.unsplash.com/photo-1648313143853-aa913f6ad44a?w=800&h=1000&fit=crop", alt: "Hair salon treatment" },
    { category: "nails", image: "https://images.unsplash.com/photo-1772322586702-73125782bd99?w=800&h=1000&fit=crop", alt: "Ombre nail design" },
    { category: "makeup", image: "https://images.unsplash.com/flagged/photo-1573470176607-59a085303294?w=800&h=1000&fit=crop", alt: "Makeup mirror application" },
    { category: "hair", image: "https://images.unsplash.com/photo-1648243652780-c7f10cf8d33a?w=800&h=1000&fit=crop", alt: "Men's haircut service" },
    { category: "bridal", image: "https://images.unsplash.com/photo-1618803210491-008ee18f7bab?w=800&h=1000&fit=crop", alt: "Bridal beauty" },
    { category: "nails", image: "https://images.unsplash.com/photo-1773808605530-17926a0463e9?w=800&h=1000&fit=crop", alt: "Silver nail art designs" },
    { category: "hair", image: "https://images.unsplash.com/photo-1696835196034-cf22e2b72736?w=800&h=1000&fit=crop", alt: "Hair salon styling" },
  ];

  const filteredItems = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div>
      {/* Hero Section with Background Image */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/contact-hero.png"
            alt="Gallery Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1560066984-138dad7b458b?w=1920&h=600&fit=crop";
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
            <h1 className="text-5xl md:text-6xl mb-6 text-white">Gallery</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Explore our portfolio of transformations and artistry
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2.5 rounded-full transition-all ${
                  activeFilter === filter.id
                    ? "bg-[#c7a55b] text-white shadow-md"
                    : "bg-[#fdfaf7] text-gray-700 hover:bg-[#c7a55b]/20"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-[#fdfaf7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={`${item.category}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer bg-white shadow-sm hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white capitalize font-medium">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500">No images found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-[#1e1c1c]">See More on Instagram</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Follow us @kensalluxe for daily beauty inspiration, behind-the-scenes content, and exclusive offers
            </p>
            <a
              href="https://instagram.com/kensalluxe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gradient-to-r from-[#c7a55b] to-[#b8944a] text-white rounded-full hover:shadow-lg transition-all hover:scale-105"
            >
              <i className="fab fa-instagram mr-2"></i>
              Follow Us
            </a>
          </motion.div>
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
            <h2 className="text-4xl md:text-5xl mb-6 text-[#1e1c1c]">Ready for Your Transformation?</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Book your appointment and let our experts bring your vision to life
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-4 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all hover:scale-105 shadow-md"
            >
              Book Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}