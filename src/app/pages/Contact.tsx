import { motion } from "motion/react";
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", service: "", date: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const whatsappNumber = "0114230433";
  const whatsappMessage = "Hi! I'd like to book an appointment at Luxe Beauty.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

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
            <h1 className="text-5xl md:text-6xl mb-6">Get in Touch</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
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
              <div className="bg-[var(--soft-white)] rounded-2xl p-8 md:p-12">
                <h2 className="text-3xl mb-8">Book Your Appointment</h2>

                {submitted && (
                  <div className="mb-8 bg-green-50 border-2 border-green-200 rounded-xl p-4">
                    <p className="text-green-800">
                      Thank you for booking! We'll confirm your appointment shortly.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white transition-colors"
                        placeholder="+254-xxx-xxx-xxx"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block mb-2">
                        Service *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white transition-colors"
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
                      <label htmlFor="date" className="block mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block mb-2">
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:border-[var(--gold)] focus:outline-none bg-white resize-none transition-colors"
                      placeholder="Any special requests or questions?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[var(--gold)] text-white rounded-full hover:bg-[#C49563] transition-all hover:scale-[1.02]"
                  >
                    Submit Booking Request
                  </button>
                </form>

                {/* WhatsApp Button */}
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-center text-muted-foreground mb-4">Or book instantly via WhatsApp</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#25D366] text-white rounded-full hover:bg-[#20BA5A] transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Book via WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[var(--nude)] rounded-2xl p-8"
              >
                <h3 className="text-xl mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-[var(--gold)]" />
                    </div>
                    <div>
                      <h4 className="mb-1">Phone</h4>
                      <a href="tel:+254114230433" className="text-muted-foreground hover:text-[var(--gold)] transition-colors">
                        +254114-230-433
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[var(--gold)]" />
                    </div>
                    <div>
                      <h4 className="mb-1">Email</h4>
                      <a href="mailto:hello@luxebeauty.com" className="text-muted-foreground hover:text-[var(--gold)] transition-colors">
                        hello@kensalluxebeauty.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[var(--gold)]" />
                    </div>
                    <div>
                      <h4 className="mb-1">Address</h4>
                      <p className="text-muted-foreground">
                        Kasarani Mwiki<br />
                        Kensal Beauty Shop
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white border border-border rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-[var(--gold)]" />
                  <h3 className="text-xl">Opening Hours</h3>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-[var(--muted)] rounded-2xl overflow-hidden aspect-square"
              >
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--nude)] to-[var(--blush-pink)]">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-[var(--gold)] mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      Kasarani Mwiki Kensal Beauty Shop
                    </p>
                    <a
                      href="https://maps.google.com/?q=Kasarani-Mwiki"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 text-[var(--gold)] hover:underline"
                    >
                      View on Google Maps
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
