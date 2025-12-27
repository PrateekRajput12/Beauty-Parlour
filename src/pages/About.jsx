import { motion } from 'framer-motion'
import { Award, Users, Clock, Shield, Heart, Sparkles } from 'lucide-react'
import { openWhatsApp } from '../utils/whatsapp'

const About = () => {
  const stats = [
    { icon: Clock, number: '10+', label: 'Years Experience' },
    { icon: Users, number: '5000+', label: 'Happy Clients' },
    { icon: Award, number: '50+', label: 'Awards Won' },
    { icon: Sparkles, number: '100+', label: 'Services Offered' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'Hygiene & Safety',
      description: 'We maintain the highest standards of cleanliness and sanitization. All tools are sterilized, and we use premium, safe products.',
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      description: 'Every client is unique. We tailor our services to your specific needs, skin type, and preferences.',
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Our certified professionals have years of experience and stay updated with the latest beauty trends and techniques.',
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'We use only luxury, internationally recognized brands to ensure the best results for your skin and hair.',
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
              About <span className="text-gradient">Luxe Beauty</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted destination for premium beauty and wellness services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Founded with a vision to bring luxury beauty services to everyone, Luxe Beauty has been a trusted name in the industry for over a decade. What started as a small salon has grown into a premium beauty destination, serving thousands of satisfied clients.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Our journey has been guided by our commitment to excellence, hygiene, and personalized care. We believe that everyone deserves to look and feel their best, and we're here to make that happen.
              </p>
              <p className="text-lg text-gray-600">
                Today, we continue to innovate, bringing you the latest beauty trends and techniques while maintaining our core values of quality, safety, and customer satisfaction.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blush-pink to-nude-beige"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="text-white" size={120} opacity={0.3} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blush-pink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-champagne-gold/20 rounded-full mb-4">
                  <stat.icon className="text-champagne-gold" size={40} />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              What sets us apart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-8 rounded-2xl shadow-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-champagne-gold/20 rounded-full flex items-center justify-center">
                      <value.icon className="text-champagne-gold" size={32} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-gray-800 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blush-pink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
              Our Expert Team
            </h2>
            <p className="text-xl text-gray-600">
              Meet the professionals behind your transformation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Senior Stylist', 'Skincare Specialist', 'Makeup Artist'].map((role, index) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-blush-pink to-nude-beige rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-white" size={64} />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 mb-2">
                  Expert {index + 1}
                </h3>
                <p className="text-champagne-gold font-medium mb-4">{role}</p>
                <p className="text-gray-600">
                  Certified professional with years of experience in delivering exceptional results.
                </p>
              </motion.div>
            ))}
          </div>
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
            Experience the Difference
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/90 mb-8"
          >
            Book your appointment and discover why thousands trust us with their beauty needs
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

export default About

