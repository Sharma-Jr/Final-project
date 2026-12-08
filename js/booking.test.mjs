import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOfferDiscount,
  createBookingRecord,
  formatInr,
  getNextCarouselIndex,
  normalizeIndianPhone,
  validateBookingInput,
} from './booking.js';

const sampleService = {
  id: 'hydra-glow',
  categoryId: 'facials',
  name: 'Signature Hydra-Glow Facial',
  duration: '60 min',
  priceInr: 2500,
  description: 'Deep hydration facial ritual for luminous skin.',
};

test('normalizeIndianPhone handles +91 and leading zero formats', () => {
  assert.equal(normalizeIndianPhone('+91 91675 55199'), '9167555199');
  assert.equal(normalizeIndianPhone('08401466230'), '8401466230');
  assert.equal(normalizeIndianPhone('98765-43210'), '9876543210');
});

test('validateBookingInput rejects invalid fields and accepts valid input', () => {
  const invalid = validateBookingInput(
    {
      clientName: 'A',
      phone: '12345',
      serviceId: '',
      date: '2026-01-01',
      timeSlot: '',
    },
    '2026-12-08'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.clientName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.serviceId);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.timeSlot);

  const valid = validateBookingInput(
    {
      clientName: 'Ananya Mishra',
      phone: '+91 91675 55199',
      serviceId: 'hydra-glow',
      date: '2026-12-10',
      timeSlot: '11:30 AM',
    },
    '2026-12-08'
  );
  assert.equal(valid.valid, true);
  assert.equal(valid.normalizedPhone, '9167555199');
  assert.deepEqual(valid.errors, {});
});

test('calculateOfferDiscount applies 20% off for FIRST20 only', () => {
  const discounted = calculateOfferDiscount(2500, 'first20');
  assert.equal(discounted.promoApplied, true);
  assert.equal(discounted.discountPercent, 20);
  assert.equal(discounted.discountAmount, 500);
  assert.equal(discounted.finalPrice, 2000);

  const regular = calculateOfferDiscount(2500, '');
  assert.equal(regular.promoApplied, false);
  assert.equal(regular.discountAmount, 0);
  assert.equal(regular.finalPrice, 2500);
});

test('createBookingRecord produces formatted phone and reference code', () => {
  const fixedNow = new Date('2026-12-08T10:00:00.000Z');
  const record = createBookingRecord(
    {
      clientName: 'Priya Tiwari',
      phone: '9167555199',
      serviceId: sampleService.id,
      date: '2026-12-12',
      timeSlot: '02:00 PM',
      promoCode: 'FIRST20',
      notes: 'Sensitive skin',
    },
    sampleService,
    fixedNow
  );

  assert.match(record.referenceCode, /^SLR-\d{5}$/);
  assert.equal(record.phone, '+91 91675 55199');
  assert.equal(record.originalPrice, 2500);
  assert.equal(record.discountAmount, 500);
  assert.equal(record.finalPrice, 2000);
  assert.equal(record.promoCode, 'FIRST20');
});

test('getNextCarouselIndex wraps cleanly forward and backward', () => {
  assert.equal(getNextCarouselIndex(0, -1, 6), 5);
  assert.equal(getNextCarouselIndex(5, 1, 6), 0);
  assert.equal(getNextCarouselIndex(2, 2, 6), 4);
  assert.equal(getNextCarouselIndex(0, 1, 0), 0);
});

test('formatInr formats Indian currency properly', () => {
  assert.equal(formatInr(1499), '₹1,499');
  assert.equal(formatInr(15000), '₹15,000');
});
