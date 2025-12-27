# ✨ Luxe Beauty - Premium Beauty Parlour Website

A high-end, professional beauty parlour website built with React.js, Tailwind CSS, and Framer Motion. Designed to attract customers and maximize WhatsApp bookings.

## 🎨 Features

- **Luxury Design**: Premium color palette with Blush Pink, Nude Beige, Champagne Gold accents
- **Fully Responsive**: Mobile-first design that works on all devices
- **WhatsApp Integration**: Direct booking via WhatsApp on all pages
- **Smooth Animations**: Framer Motion animations and micro-interactions
- **SEO Optimized**: Clean structure and meta tags
- **No Backend Required**: All forms redirect to WhatsApp

## 📄 Pages

1. **Home** - Hero section, service highlights, testimonials preview
2. **About Us** - Salon story, values, team showcase
3. **Services** - Complete service listings with pricing
4. **Booking** - Appointment booking form (redirects to WhatsApp)
5. **Gallery** - Before/after images with category filters
6. **Testimonials** - Customer reviews with ratings
7. **Offers** - Special packages and discounts
8. **Contact** - Contact form, map, and quick contact options

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## ⚙️ Configuration

### WhatsApp Number

Update the WhatsApp number in:
- `src/components/WhatsAppButton.jsx` (default phoneNumber prop)
- `src/utils/whatsapp.js` (default phoneNumber parameter)
- All page components that use `openWhatsApp()`

Current default: `+919876543210`

### Contact Information

Update contact details in:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`

### Images

Replace placeholder images in:
- `src/pages/Gallery.jsx` - Update image URLs
- `src/pages/Home.jsx` - Update hero background image

### Google Maps

Add your actual Google Maps embed in `src/pages/Contact.jsx` (currently shows placeholder)

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- `blush-pink`
- `nude-beige`
- `champagne-gold`
- `soft-lavender`

### Fonts

Fonts are loaded from Google Fonts:
- **Headings**: Playfair Display
- **Body**: Poppins

## 📱 WhatsApp Integration

The website uses WhatsApp Web API for booking:
- Floating button on all pages
- Pre-filled messages with booking details
- Service-specific inquiry messages
- Works on both mobile and desktop

## 🔧 Form Handling

Currently, all forms redirect to WhatsApp. To add email functionality:
1. Sign up for EmailJS or Formspree
2. Update form submission handlers in:
   - `src/pages/Booking.jsx`
   - `src/pages/Contact.jsx`

## 📦 Dependencies

- **React** - UI library
- **React Router** - Navigation
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## 🎯 Production Checklist

- [ ] Update WhatsApp number
- [ ] Update contact information
- [ ] Replace placeholder images with actual photos
- [ ] Add Google Maps embed with actual location
- [ ] Configure EmailJS/Formspree for contact forms (optional)
- [ ] Update meta tags in `index.html`
- [ ] Test all WhatsApp links
- [ ] Test on mobile devices
- [ ] Optimize images
- [ ] Add analytics (Google Analytics, etc.)

## 📄 License

This project is open source and available for commercial use.

## 🙏 Support

For questions or support, please contact us through the website's contact page.

---

Built with ❤️ for luxury beauty salons

