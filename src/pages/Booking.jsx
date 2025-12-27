import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone, Sparkles } from 'lucide-react'
import { openWhatsApp, generateBookingMessage } from '../utils/whatsapp'

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  })

  const services = [
    'Hair Cut & Styling',
    'Hair Coloring',
    'Hair Treatment',
    'Hair Spa',
    'Basic Facial',
    'Gold Facial',
    'Diamond Facial',
    'Party Makeup',
    'HD Makeup',
    'Bridal Makeup',
    'Bridal Package',
    'Full Body Massage',
    'Manicure & Pedicure',
    'Other',
  ]

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM',
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
      alert('Please fill in all fields')
      return
    }
    const message = generateBookingMessage(formData)
    openWhatsApp('+919876543210', message)
  }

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
              Book Your <span className="text-gradient">Appointment</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fill in the details below and we'll redirect you to WhatsApp for instant confirmation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-8 md:p-12 rounded-3xl shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <User size={20} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Phone size={20} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Service Field */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Sparkles size={20} />
                  Select Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date and Time Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Field */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                    <Calendar size={20} />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  />
                </div>

                {/* Time Field */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                    <Clock size={20} />
                    Preferred Time
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-champagne-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-blush-pink-dark to-champagne-gold text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all mt-8"
              >
                Book on WhatsApp
              </motion.button>

              <p className="text-center text-gray-600 text-sm mt-4">
                You'll be redirected to WhatsApp with your booking details pre-filled
              </p>
            </form>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-600 mb-4">Or contact us directly:</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+919876543210"
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-white border-2 border-champagne-gold text-champagne-gold rounded-full font-semibold hover:bg-champagne-gold hover:text-white transition-all"
              >
                Call Now: +91 98765 43210
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => openWhatsApp('+919876543210', 'Hello, I want to book an appointment.')}
                className="px-6 py-3 bg-[#25D366] text-white rounded-full font-semibold hover:shadow-lg transition-all"
              >
                WhatsApp Direct
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Booking

