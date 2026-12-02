import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Sending data to your local Express backend
      const res = await fetch("https://kensal-luxe-beauty.onrender.com/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Booking failed. Please try again.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", date: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const whatsappNumber = "0114230433";
  const whatsappMessage = "Hi! I'd like to book an appointment at Kensal Luxe Beauty.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div>
      {/* Hero Section with Background Image */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/contact-hero.png"
            alt="Luxury Beauty Salon"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1920&h=600&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6 text-white">Get in Touch</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Ready to experience luxury beauty? Book your appointment today
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-[#fdfaf7] rounded-2xl p-8 md:p-12 shadow-lg">
                <h2 className="text-3xl mb-8 text-[#1e1c1c]">Book Your Appointment</h2>

                {submitted && (
                  <div className="mb-8 bg-green-50 border-2 border-green-200 rounded-xl p-4">
                    <p className="text-green-800">
                      Thank you for booking! We'll confirm your appointment shortly.
                    </p>
                  </div>
                )}

                {error && (
                  <div className="mb-8 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                    <p className="text-red-800">{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block mb-2 font-medium">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white transition-colors"
                        placeholder="+254-xxx-xxx-xxx"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block mb-2 font-medium">
                        Service *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="makeup">Makeup Services</option>
                        <option value="hair">Hair Services</option>
                        <option value="nails">Nail Services</option>
                        <option value="barber">Barber Services</option>
                        <option value="package">Signature Package</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="date" className="block mb-2 font-medium">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block mb-2 font-medium">
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none bg-white resize-none transition-colors"
                      placeholder="Any special requests or questions?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-4 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all hover:scale-[1.02] shadow-md disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {loading ? "Submitting..." : "Submit Booking Request"}
                  </button>
                </form>

                {/* WhatsApp Button */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-center text-gray-600 mb-4">Or book instantly via WhatsApp</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#25D366] text-white rounded-full hover:bg-[#20BA5A] transition-all shadow-md"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Book via WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Info Sidebar with Background Images */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information Card with Background */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl p-8 overflow-hidden shadow-lg"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="/images/contact-info-bg.jpg"
                    alt="Contact Background"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=600&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1e1c1c]/90 to-[#c7a55b]/80"></div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl mb-6 text-white">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-[#c7a55b]" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-white font-medium">Phone</h4>
                        <a href="tel:+254114230433" className="text-white/80 hover:text-white transition-colors">
                          +254114-230-433
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#c7a55b]" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-white font-medium">Email</h4>
                        <a href="mailto:hello@kensalluxebeauty.com" className="text-white/80 hover:text-white transition-colors">
                          hello@kensalluxebeauty.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#c7a55b]" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-white font-medium">Address</h4>
                        <p className="text-white/80">
                          Kasarani Mwiki<br />
                          Kensal Beauty Shop
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Opening Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#fde6e3] flex items-center justify-center">
                    <Clock className="w-6 h-6 text-[#c7a55b]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1e1c1c]">Opening Hours</h3>
                </div>
                <div className="space-y-3 text-gray-600">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium">Monday - Friday</span>
                    <span>8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium">Saturday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-medium">Sunday</span>
                    <span>10:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </motion.div>

              {/* Map Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="relative w-full h-64 bg-gradient-to-br from-[#fde6e3] to-[#fdfaf7] flex items-center justify-center">
                  {/* Background pattern image */}
                  <div className="absolute inset-0 opacity-10">
                    <img
                      src="/images/map-pattern.jpg"
                      alt="Map"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="text-center p-8 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-[#c7a55b]/20 flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-[#c7a55b]" />
                    </div>
                    <p className="text-gray-700 font-medium mb-2">
                      Kasarani Mwiki, Kensal Beauty Shop
                    </p>
                    <a
                      href="https://maps.google.com/?q=Kasarani-Mwiki"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 px-6 py-2 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-all text-sm"
                    >
                      <i className="fas fa-map-marker-alt mr-2"></i>
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}