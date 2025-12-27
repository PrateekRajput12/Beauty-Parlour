import { motion } from 'framer-motion'
import { Sparkles, Calendar, Gift, ArrowRight } from 'lucide-react'
import { openWhatsApp } from '../utils/whatsapp'

const Offers = () => {
  const offers = [
    {
      title: 'Bridal Package',
      subtitle: 'Complete Wedding Look',
      discount: '20% OFF',
      originalPrice: '₹50,000',
      price: '₹40,000',
      features: [
        'Bridal Makeup & Hair',
        'Pre-Bridal Skincare Sessions',
        'Mehendi Design',
        'Trial Session Included',
        'Draping Assistance',
      ],
      validUntil: 'Limited Time',
      icon: '👰',
      gradient: 'from-blush-pink-dark to-champagne-gold',
    },
    {
      title: 'Hair Care Combo',
      subtitle: 'Hair Spa + Treatment',
      discount: '30% OFF',
      originalPrice: '₹5,000',
      price: '₹3,500',
      features: [
        'Hair Spa Session',
        'Deep Conditioning Treatment',
        'Hair Cut & Styling',
        'Free Hair Consultation',
      ],
      validUntil: 'This Month',
      icon: '💇',
      gradient: 'from-soft-lavender to-blush-pink',
    },
    {
      title: 'Facial Package',
      subtitle: 'Monthly Skincare',
      discount: '25% OFF',
      originalPrice: '₹8,000',
      price: '₹6,000',
      features: [
        '4 Facial Sessions',
        'Diamond Facial Included',
        'Skincare Consultation',
        'Free Home Care Tips',
      ],
      validUntil: 'Seasonal Offer',
      icon: '✨',
      gradient: 'from-champagne-gold to-nude-beige',
    },
    {
      title: 'Makeup Combo',
      subtitle: 'Hair + Makeup',
      discount: '15% OFF',
      originalPrice: '₹10,000',
      price: '₹8,500',
      features: [
        'HD Makeup',
        'Hair Styling',
        'Draping Assistance',
        'Touch-up Kit Included',
      ],
      validUntil: 'Weekend Special',
      icon: '💄',
      gradient: 'from-blush-pink to-soft-lavender',
    },
    {
      title: 'Spa Day Package',
      subtitle: 'Full Body Relaxation',
      discount: '35% OFF',
      originalPrice: '₹6,000',
      price: '₹3,900',
      features: [
        'Full Body Massage',
        'Aromatherapy',
        'Body Scrub',
        'Manicure & Pedicure',
      ],
      validUntil: 'This Week',
      icon: '🧘',
      gradient: 'from-nude-beige to-champagne-gold',
    },
    {
      title: 'New Client Special',
      subtitle: 'First Visit Discount',
      discount: '40% OFF',
      originalPrice: 'Any Service',
      price: 'First Visit',
      features: [
        '40% Off on First Service',
        'Free Consultation',
        'Complimentary Hair Wash',
        'Welcome Gift',
      ],
      validUntil: 'Always Available',
      icon: '🎁',
      gradient: 'from-champagne-gold to-blush-pink-dark',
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
              Special <span className="text-gradient">Offers</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Exclusive packages and discounts to make your beauty journey more affordable
            </p>
          </motion.div>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-gray-100 hover:border-champagne-gold transition-all"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${offer.gradient} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 text-8xl opacity-20">{offer.icon}</div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                        {offer.discount}
                      </span>
                      <Sparkles size={24} />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-1">{offer.title}</h3>
                    <p className="text-white/90">{offer.subtitle}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-display font-bold text-champagne-gold">
                      {offer.price}
                    </span>
                    {offer.originalPrice !== 'Any Service' && (
                      <span className="text-gray-400 line-through text-lg">
                        {offer.originalPrice}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {offer.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700">
                        <span className="text-champagne-gold mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <Calendar size={16} />
                    <span>Valid: {offer.validUntil}</span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openWhatsApp('+919876543210', `Hello, I'm interested in the ${offer.title} offer. Please provide more details.`)}
                    className={`w-full px-6 py-3 bg-gradient-to-r ${offer.gradient} text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2`}
                  >
                    Book Now <ArrowRight size={18} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blush-pink-dark via-champagne-gold to-blush-pink-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Gift className="mx-auto text-white mb-4" size={64} />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Don't Miss Out!
            </h2>
            <p className="text-xl text-white/90 mb-8">
              These offers are for a limited time. Book now to secure your discount!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openWhatsApp('+919876543210', 'Hello, I want to know more about your current offers and packages.')}
              className="px-10 py-5 bg-white text-champagne-gold rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
            >
              Contact Us for Offers
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Offers

