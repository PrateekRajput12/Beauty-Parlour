import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'I\'ve been coming to Luxe Beauty for over 2 years now, and I\'m always amazed by their professionalism and attention to detail. The hair coloring service is exceptional, and the staff makes you feel like royalty!',
      service: 'Hair Coloring',
      image: '👩',
    },
    {
      name: 'Anjali Mehta',
      rating: 5,
      text: 'Best bridal package I could have asked for! The makeup artist was incredibly skilled, and I felt absolutely beautiful on my wedding day. The entire team was so accommodating and professional.',
      service: 'Bridal Package',
      image: '👰',
    },
    {
      name: 'Riya Patel',
      rating: 5,
      text: 'The facial treatments here are top-notch. My skin has never looked better! The products they use are premium quality, and the ambiance is so relaxing. Highly recommend!',
      service: 'Diamond Facial',
      image: '✨',
    },
    {
      name: 'Sneha Reddy',
      rating: 5,
      text: 'I love how clean and hygienic everything is. The staff follows all safety protocols, which gives me so much confidence. The hair spa treatment left my hair silky smooth!',
      service: 'Hair Spa',
      image: '💇',
    },
    {
      name: 'Kavya Nair',
      rating: 5,
      text: 'The HD makeup for my engagement was flawless! The makeup artist took time to understand my preferences and created the perfect look. I received so many compliments!',
      service: 'HD Makeup',
      image: '💄',
    },
    {
      name: 'Meera Joshi',
      rating: 5,
      text: 'What sets Luxe Beauty apart is their personalized approach. They really listen to what you want and deliver beyond expectations. The gold facial is my favorite!',
      service: 'Gold Facial',
      image: '🌟',
    },
    {
      name: 'Divya Kumar',
      rating: 5,
      text: 'I\'ve tried many salons, but none compare to Luxe Beauty. The quality of service, the premium products, and the expert staff make it worth every penny. My go-to salon now!',
      service: 'Hair Treatment',
      image: '💫',
    },
    {
      name: 'Shreya Agarwal',
      rating: 5,
      text: 'The bridal hair styling was absolutely stunning! They created exactly what I envisioned and more. The team is so talented and professional. Thank you for making my day special!',
      service: 'Bridal Hair',
      image: '👑',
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
              Client <span className="text-gradient">Testimonials</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our satisfied clients about their experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-soft-lavender/50 to-blush-pink/50 p-8 rounded-2xl shadow-lg relative"
              >
                <Quote className="absolute top-4 right-4 text-champagne-gold/20" size={40} />
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h3 className="font-display font-semibold text-xl text-gray-800">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-champagne-gold font-medium">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-champagne-gold fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blush-pink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-display font-bold text-gray-800 mb-4">
              Trusted by Thousands
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '5000+', label: 'Happy Clients' },
              { number: '4.9/5', label: 'Average Rating' },
              { number: '98%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials

