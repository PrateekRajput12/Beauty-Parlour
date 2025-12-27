import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { openWhatsApp } from '../utils/whatsapp'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, you would integrate with EmailJS or Formspree here
    const message = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
    openWhatsApp('+919876543210', `Hello, I have a query:\n\n${message}`)
    setFormData({ name: '', email: '', phone: '', message: '' })
    alert('You will be redirected to WhatsApp to send your message.')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+91 98765 43210',
      link: 'tel:+919876543210',
      color: 'text-champagne-gold',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@luxebeauty.com',
      link: 'mailto:info@luxebeauty.com',
      color: 'text-champagne-gold',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Beauty Street, City, State - 123456',
      link: '#',
      color: 'text-champagne-gold',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Sat: 9:00 AM - 8:00 PM\nSun: 10:00 AM - 6:00 PM',
      link: '#',
      color: 'text-champagne-gold',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-luxury-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Reach out to us through any of these channels
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-champagne-gold/20 rounded-full mb-4 ${info.color}`}>
                  <info.icon size={32} />
                </div>
                <h3 className="font-display font-semibold text-gray-800 mb-2">{info.title}</h3>
                <p className="text-gray-600 whitespace-pre-line">{info.content}</p>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-8 rounded-3xl shadow-2xl"
            >
              <h2 className="text-3xl font-display font-bold text-gray-800 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your Email"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Your Phone Number"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Your Message"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blush-pink-dark to-champagne-gold text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Send Message <Send size={20} />
                </motion.button>
                <p className="text-sm text-gray-600 text-center">
                  You'll be redirected to WhatsApp to send your message
                </p>
              </form>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="h-full min-h-[500px] bg-gradient-to-br from-blush-pink to-nude-beige flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="mx-auto text-champagne-gold mb-4" size={64} />
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                    Visit Our Salon
                  </h3>
                  <p className="text-gray-600 mb-6">
                    123 Beauty Street<br />
                    City, State - 123456
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    (Google Maps embed can be added here with your actual location)
                  </p>
                  <motion.a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="inline-block px-6 py-3 bg-champagne-gold text-white rounded-full font-semibold hover:shadow-lg transition-all"
                  >
                    Open in Google Maps
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 bg-gradient-to-b from-white to-blush-pink/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-display font-bold text-gray-800 mb-8"
          >
            Quick Contact Options
          </motion.h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white border-2 border-champagne-gold text-champagne-gold rounded-full font-bold hover:bg-champagne-gold hover:text-white transition-all shadow-lg"
            >
              Call Now
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openWhatsApp('+919876543210', 'Hello, I have a query.')}
              className="px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:shadow-lg transition-all shadow-lg"
            >
              WhatsApp Us
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

