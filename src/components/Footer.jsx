import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import { motion } from 'framer-motion'
import { openWhatsApp } from '../utils/whatsapp'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    QuickLinks: [
      { path: '/', label: 'Home' },
      { path: '/about', label: 'About Us' },
      { path: '/services', label: 'Services' },
      { path: '/gallery', label: 'Gallery' },
    ],
    Services: [
      { path: '/services#hair', label: 'Hair Services' },
      { path: '/services#facial', label: 'Facial & Skincare' },
      { path: '/services#makeup', label: 'Makeup' },
      { path: '/services#bridal', label: 'Bridal Services' },
    ],
    Support: [
      { path: '/testimonials', label: 'Testimonials' },
      { path: '/offers', label: 'Offers' },
      { path: '/booking', label: 'Book Appointment' },
      { path: '/contact', label: 'Contact Us' },
    ],
  }

  return (
    <footer className="bg-gradient-to-b from-white to-blush-pink/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-display font-bold text-gradient mb-4">
              ✨ Luxe Beauty
            </h3>
            <p className="text-gray-600 mb-4">
              Your trusted destination for premium beauty and wellness services. Experience luxury, elegance, and excellence.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="text-gray-600 hover:text-champagne-gold transition-colors"
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="text-gray-600 hover:text-champagne-gold transition-colors"
              >
                <Facebook size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="font-display font-semibold text-gray-800 mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-600 hover:text-champagne-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 pt-8 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="text-champagne-gold" size={20} />
              <a href="tel:+919876543210" className="text-gray-600 hover:text-champagne-gold">
                +91 98765 43210
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="text-champagne-gold" size={20} />
              <a href="mailto:info@luxebeauty.com" className="text-gray-600 hover:text-champagne-gold">
                info@luxebeauty.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="text-champagne-gold" size={20} />
              <span className="text-gray-600">123 Beauty Street, City</span>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p>&copy; {currentYear} Luxe Beauty. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

