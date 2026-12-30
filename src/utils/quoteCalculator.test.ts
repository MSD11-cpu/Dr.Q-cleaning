import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuote,
  formatWhatsAppMessage,
  generateWhatsAppLink,
  validateQuoteForm,
  BASE_PRICING,
  FREQUENCY_DISCOUNTS
} from './quoteCalculator.ts';

test('calculateQuote computes base residential price correctly with zero discount on one-time', () => {
  const result = calculateQuote({
    serviceType: 'residential',
    propertySize: '1-2-bed',
    frequency: 'one-time',
    location: 'Lekki Phase 1',
    addons: []
  });

  assert.equal(result.basePrice, 38000);
  assert.equal(result.frequencyDiscountPercent, 0);
  assert.equal(result.discountedTotal, 38000);
  assert.equal(result.addonTotal, 0);
  assert.equal(result.estimatedTotal, 38000);
  assert.equal(result.formattedEstimate, '₦38,000');
});

test('calculateQuote applies recurring frequency discount and addons', () => {
  const result = calculateQuote({
    serviceType: 'residential',
    propertySize: '3-4-bed',
    frequency: 'weekly', // 20% discount on 55000 = 44000
    location: 'Ikoyi',
    addons: ['sofa-steam', 'balcony-pressure-wash'] // 25000 + 15000 = 40000
  });

  assert.equal(result.basePrice, 55000);
  assert.equal(result.frequencyDiscountPercent, 20);
  assert.equal(result.discountedTotal, 44000);
  assert.equal(result.addonTotal, 40000);
  assert.equal(result.estimatedTotal, 84000);
  assert.equal(result.formattedEstimate, '₦84,000');
});

test('formatWhatsAppMessage formats clean text containing all customer details', () => {
  const encoded = formatWhatsAppMessage({
    fullName: 'Adekunle Gold',
    phone: '08137361625',
    email: 'ade@example.com',
    service: 'Deep Cleaning',
    propertySize: '3-4 Bedroom Flat',
    frequency: 'One-time',
    location: 'Victoria Island',
    estimatedPrice: '₦95,000',
    notes: 'Please bring floor scrubber for kitchen tiles'
  });

  const decoded = decodeURIComponent(encoded);
  assert.match(decoded, /Adekunle Gold/);
  assert.match(decoded, /08137361625/);
  assert.match(decoded, /Deep Cleaning/);
  assert.match(decoded, /Victoria Island/);
  assert.match(decoded, /₦95,000/);
});

test('validateQuoteForm validates required fields correctly', () => {
  const invalid = validateQuoteForm({
    fullName: '',
    phone: '123',
    service: '',
    location: ''
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.location);

  const valid = validateQuoteForm({
    fullName: 'Chidinma Okafor',
    phone: '08137361625',
    service: 'residential',
    location: 'Chevron, Lekki'
  });

  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});
