/**
 * Quote Calculator & Booking Logic for Dr. Q Cleaning & Fumigation Services
 */

export interface QuoteInput {
  serviceType: 'residential' | 'commercial' | 'recurring' | 'fumigation' | 'deep-cleaning' | 'move-in' | 'airbnb' | 'sofa';
  propertySize: 'studio' | '1-2-bed' | '3-4-bed' | '5plus-bed' | 'small-office' | 'large-commercial';
  frequency: 'one-time' | 'weekly' | 'bi-weekly' | 'monthly';
  location: string;
  addons: string[];
}

export interface QuoteResult {
  basePrice: number;
  frequencyDiscountPercent: number;
  discountedTotal: number;
  addonTotal: number;
  estimatedTotal: number;
  formattedEstimate: string;
}

export const BASE_PRICING: Record<string, Record<string, number>> = {
  residential: {
    'studio': 25000,
    '1-2-bed': 38000,
    '3-4-bed': 55000,
    '5plus-bed': 80000,
    'small-office': 45000,
    'large-commercial': 95000,
  },
  'deep-cleaning': {
    'studio': 40000,
    '1-2-bed': 65000,
    '3-4-bed': 95000,
    '5plus-bed': 140000,
    'small-office': 75000,
    'large-commercial': 160000,
  },
  recurring: {
    'studio': 20000,
    '1-2-bed': 32000,
    '3-4-bed': 48000,
    '5plus-bed': 70000,
    'small-office': 40000,
    'large-commercial': 85000,
  },
  fumigation: {
    'studio': 30000,
    '1-2-bed': 45000,
    '3-4-bed': 65000,
    '5plus-bed': 95000,
    'small-office': 55000,
    'large-commercial': 120000,
  },
  commercial: {
    'studio': 35000,
    '1-2-bed': 50000,
    '3-4-bed': 75000,
    '5plus-bed': 110000,
    'small-office': 60000,
    'large-commercial': 130000,
  },
  'move-in': {
    'studio': 45000,
    '1-2-bed': 70000,
    '3-4-bed': 105000,
    '5plus-bed': 155000,
    'small-office': 80000,
    'large-commercial': 175000,
  },
  airbnb: {
    'studio': 22000,
    '1-2-bed': 35000,
    '3-4-bed': 50000,
    '5plus-bed': 75000,
    'small-office': 45000,
    'large-commercial': 90000,
  },
  sofa: {
    'studio': 20000,
    '1-2-bed': 30000,
    '3-4-bed': 45000,
    '5plus-bed': 60000,
    'small-office': 40000,
    'large-commercial': 80000,
  },
};

export const ADDON_PRICING: Record<string, number> = {
  'sofa-steam': 25000,
  'fumigation-combo': 35000,
  'balcony-pressure-wash': 15000,
  'refrigerator-deep-clean': 12000,
  'oven-degreasing': 10000,
  'mattress-sanitization': 18000,
};

export const FREQUENCY_DISCOUNTS: Record<string, number> = {
  'one-time': 0,
  'weekly': 20, // 20% discount on recurring regular visits
  'bi-weekly': 15, // 15% discount
  'monthly': 10, // 10% discount
};

export function calculateQuote(input: QuoteInput): QuoteResult {
  const serviceRates = BASE_PRICING[input.serviceType] || BASE_PRICING['residential'];
  const basePrice = serviceRates[input.propertySize] || 45000;
  
  const discountPercent = FREQUENCY_DISCOUNTS[input.frequency] || 0;
  const discountedTotal = Math.round(basePrice * (1 - discountPercent / 100));

  let addonTotal = 0;
  if (Array.isArray(input.addons)) {
    for (const addon of input.addons) {
      if (ADDON_PRICING[addon]) {
        addonTotal += ADDON_PRICING[addon];
      }
    }
  }

  const estimatedTotal = discountedTotal + addonTotal;

  return {
    basePrice,
    frequencyDiscountPercent: discountPercent,
    discountedTotal,
    addonTotal,
    estimatedTotal,
    formattedEstimate: `₦${estimatedTotal.toLocaleString()}`,
  };
}

export function formatWhatsAppMessage(data: {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  propertySize: string;
  frequency: string;
  location: string;
  notes?: string;
  estimatedPrice?: string;
}): string {
  const lines = [
    `*NEW QUOTE REQUEST - DR. Q CLEANING*`,
    `--------------------------------`,
    `*Customer Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    data.email ? `*Email:* ${data.email}` : null,
    `*Service Required:* ${data.service}`,
    `*Property / Space:* ${data.propertySize}`,
    `*Frequency:* ${data.frequency}`,
    `*Lagos Location / Area:* ${data.location}`,
    data.estimatedPrice ? `*Online Estimate:* ${data.estimatedPrice}` : null,
    data.notes ? `*Additional Notes:* ${data.notes}` : null,
    `--------------------------------`,
    `_Sent via Dr. Q Official Website_`,
  ].filter(Boolean);

  return encodeURIComponent(lines.join('\n'));
}

export function generateWhatsAppLink(
  phone: string,
  messageData: Parameters<typeof formatWhatsAppMessage>[0]
): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const encoded = formatWhatsAppMessage(messageData);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export function validateQuoteForm(data: {
  fullName: string;
  phone: string;
  service: string;
  location: string;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name';
  }

  const cleanPhone = data.phone.replace(/\s+/g, '');
  if (!cleanPhone || cleanPhone.length < 10) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits)';
  }

  if (!data.service) {
    errors.service = 'Please select a service';
  }

  if (!data.location || data.location.trim().length < 2) {
    errors.location = 'Please select or enter your Lagos location';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
