/**
 * Utility functions for WhatsApp integration
 */
import { CONFIG } from '../config/constants'

/**
 * Opens WhatsApp with a pre-filled message
 * @param {string} phoneNumber - Phone number with country code (e.g., +919876543210)
 * @param {string} message - Pre-filled message
 */
export const openWhatsApp = (phoneNumber = CONFIG.whatsapp.phone, message = CONFIG.whatsapp.defaultMessage) => {
  const cleanPhone = phoneNumber.replace(/\D/g, '')
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`
  window.open(whatsappUrl, '_blank')
}

/**
 * Generates a booking message for WhatsApp
 * @param {Object} bookingData - Booking information
 * @returns {string} Formatted message
 */
export const generateBookingMessage = (bookingData) => {
  const { name, phone, service, date, time } = bookingData
  return `Hello, I want to book an appointment:

Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}

Please confirm my booking. Thank you!`
}

/**
 * Generates a service inquiry message
 * @param {string} serviceName - Name of the service
 * @returns {string} Formatted message
 */
export const generateServiceMessage = (serviceName) => {
  return `Hello, I'm interested in booking ${serviceName}. Could you please provide more details about pricing and availability?`
}

