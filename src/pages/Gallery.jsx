import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [lightboxImage, setLightboxImage] = useState(null)

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'hair', name: 'Hair' },
    { id: 'facial', name: 'Facial' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'bridal', name: 'Bridal' },
  ]

  // Sample gallery images - In production, these would be actual image URLs
  const galleryImages = [
    { id: 1, category: 'hair', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800', title: 'Hair Styling' },
    { id: 2, category: 'hair', url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800', title: 'Hair Color' },
    { id: 3, category: 'facial', url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800', title: 'Facial Treatment' },
    { id: 4, category: 'makeup', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', title: 'Party Makeup' },
    { id: 5, category: 'bridal', url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800', title: 'Bridal Look' },
    { id: 6, category: 'hair', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800', title: 'Hair Treatment' },
    { id: 7, category: 'facial', url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800', title: 'Skincare' },
    { id: 8, category: 'makeup', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', title: 'HD Makeup' },
    { id: 9, category: 'bridal', url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800', title: 'Bridal Package' },
    { id: 10, category: 'hair', url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800', title: 'Hair Spa' },
    { id: 11, category: 'facial', url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800', title: 'Gold Facial' },
    { id: 12, category: 'makeup', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', title: 'Engagement Makeup' },
  ]

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory)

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
              Our <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our beautiful transformations and stunning results
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blush-pink-dark to-champagne-gold text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setLightboxImage(image)}
                  className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer group"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-display font-semibold text-lg">{image.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-champagne-gold transition-colors"
              >
                <X size={32} />
              </button>
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-w-full max-h-[90vh] rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <h3 className="text-white font-display font-semibold text-2xl">
                  {lightboxImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery

