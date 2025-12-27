import { motion } from 'framer-motion'
import { ArrowRight, Clock, Star } from 'lucide-react'
import { openWhatsApp, generateServiceMessage } from '../utils/whatsapp'

const Services = () => {
  const serviceCategories = [
    {
      id: 'hair',
      name: 'Hair Services',
      icon: '💇',
      services: [
        { name: 'Hair Cut & Styling', price: '₹500 - ₹1,500', duration: '45 min' },
        { name: 'Hair Coloring', price: '₹2,000 - ₹8,000', duration: '2-3 hours' },
        { name: 'Hair Treatment', price: '₹1,500 - ₹5,000', duration: '1-2 hours' },
        { name: 'Hair Spa', price: '₹1,200 - ₹3,500', duration: '1.5 hours' },
        { name: 'Hair Rebonding', price: '₹3,000 - ₹12,000', duration: '4-5 hours' },
        { name: 'Keratin Treatment', price: '₹4,000 - ₹15,000', duration: '3-4 hours' },
      ],
    },
    {
      id: 'facial',
      name: 'Facial & Skincare',
      icon: '✨',
      services: [
        { name: 'Basic Facial', price: '₹800 - ₹1,500', duration: '1 hour' },
        { name: 'Gold Facial', price: '₹2,000 - ₹3,500', duration: '1.5 hours' },
        { name: 'Diamond Facial', price: '₹3,000 - ₹5,000', duration: '1.5 hours' },
        { name: 'Anti-Aging Facial', price: '₹2,500 - ₹4,500', duration: '1.5 hours' },
        { name: 'Acne Treatment', price: '₹1,500 - ₹3,000', duration: '1 hour' },
        { name: 'Hydrating Facial', price: '₹1,800 - ₹3,200', duration: '1 hour' },
      ],
    },
    {
      id: 'makeup',
      name: 'Makeup',
      icon: '💄',
      services: [
        { name: 'Party Makeup', price: '₹1,500 - ₹3,500', duration: '1.5 hours' },
        { name: 'Engagement Makeup', price: '₹2,500 - ₹5,000', duration: '2 hours' },
        { name: 'HD Makeup', price: '₹3,000 - ₹6,000', duration: '2 hours' },
        { name: 'Airbrush Makeup', price: '₹4,000 - ₹8,000', duration: '2 hours' },
        { name: 'Hair & Makeup Combo', price: '₹4,500 - ₹10,000', duration: '3 hours' },
      ],
    },
    {
      id: 'bridal',
      name: 'Bridal Services',
      icon: '👰',
      services: [
        { name: 'Bridal Makeup', price: '₹8,000 - ₹25,000', duration: '3-4 hours' },
        { name: 'Bridal Hair Styling', price: '₹3,000 - ₹8,000', duration: '2 hours' },
        { name: 'Complete Bridal Package', price: '₹15,000 - ₹50,000', duration: 'Full Day' },
        { name: 'Pre-Bridal Package', price: '₹10,000 - ₹30,000', duration: 'Multiple Sessions' },
        { name: 'Mehendi Design', price: '₹1,500 - ₹5,000', duration: '2-3 hours' },
      ],
    },
    {
      id: 'spa',
      name: 'Spa & Relaxation',
      icon: '🧘',
      services: [
        { name: 'Full Body Massage', price: '₹2,000 - ₹4,000', duration: '1.5 hours' },
        { name: 'Aromatherapy', price: '₹1,500 - ₹3,000', duration: '1 hour' },
        { name: 'Body Scrub', price: '₹1,800 - ₹3,500', duration: '1 hour' },
        { name: 'Manicure & Pedicure', price: '₹800 - ₹2,500', duration: '1.5 hours' },
        { name: 'Waxing Services', price: '₹500 - ₹3,000', duration: '30-60 min' },
      ],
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
              Our <span className="text-gradient">Premium Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of luxury beauty and wellness services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              id={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="text-5xl">{category.icon}</span>
                <h2 className="text-4xl font-display font-bold text-gray-800">
                  {category.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, serviceIndex) => (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: serviceIndex * 0.05, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-display font-semibold text-gray-800 flex-1">
                        {service.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-champagne-gold">
                        {service.price}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openWhatsApp('+919876543210', generateServiceMessage(service.name))}
                      className="w-full px-4 py-2 bg-gradient-to-r from-blush-pink-dark to-champagne-gold text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      Book Now <ArrowRight size={18} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blush-pink-dark via-champagne-gold to-blush-pink-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Ready to Book Your Service?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/90 mb-8"
          >
            Contact us on WhatsApp for instant booking and personalized consultation
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openWhatsApp('+919876543210', 'Hello, I want to book an appointment.')}
            className="px-10 py-5 bg-white text-champagne-gold rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
          >
            Book on WhatsApp
          </motion.button>
        </div>
      </section>
    </div>
  )
}

export default Services

