const STORAGE_KEY = 'salonairee_bookings_v1';

export function normalizeIndianPhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBookingInput(
  input,
  todayIso = new Date().toISOString().slice(0, 10)
) {
  const errors = {};
  const trimmedName = String(input.clientName ?? '').trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (trimmedName.length < 2) {
    errors.clientName = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!String(input.serviceId ?? '').trim()) {
    errors.serviceId = 'Please select a service or package.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(input.date ?? ''))) {
    errors.date = 'Please choose an appointment date.';
  } else if (input.date < todayIso) {
    errors.date = 'Please choose today or a future date.';
  }

  if (!String(input.timeSlot ?? '').trim()) {
    errors.timeSlot = 'Please select a preferred time slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    normalizedPhone,
    errors,
  };
}

export function calculateOfferDiscount(basePriceInr, promoCode = '') {
  const sanitizedPrice = Math.max(0, Math.round(Number(basePriceInr) || 0));
  const normalizedCode = String(promoCode ?? '').trim().toUpperCase();

  if (normalizedCode === 'FIRST20') {
    const discountAmount = Math.round(sanitizedPrice * 0.2);
    return {
      originalPrice: sanitizedPrice,
      discountPercent: 20,
      discountAmount,
      finalPrice: sanitizedPrice - discountAmount,
      promoApplied: true,
    };
  }

  return {
    originalPrice: sanitizedPrice,
    discountPercent: 0,
    discountAmount: 0,
    finalPrice: sanitizedPrice,
    promoApplied: false,
  };
}

export function createBookingRecord(input, service, now = new Date()) {
  const normalizedPhone = normalizeIndianPhone(input.phone);
  const pricing = calculateOfferDiscount(service.priceInr, input.promoCode);
  const suffix = String(now.getTime()).slice(-5);

  return {
    id: `bk_${now.getTime()}_${Math.random().toString(36).slice(2, 6)}`,
    referenceCode: `SLR-${suffix}`,
    clientName: String(input.clientName ?? '').trim(),
    phone: `+91 ${normalizedPhone.slice(0, 5)} ${normalizedPhone.slice(5)}`,
    serviceId: service.id,
    serviceName: service.name,
    date: input.date,
    timeSlot: input.timeSlot,
    originalPrice: pricing.originalPrice,
    discountAmount: pricing.discountAmount,
    finalPrice: pricing.finalPrice,
    promoCode: pricing.promoApplied ? 'FIRST20' : null,
    notes: String(input.notes ?? '').trim(),
    createdAt: now.toISOString(),
  };
}

export function formatInr(amount) {
  return `₹${Math.round(Number(amount) || 0).toLocaleString('en-IN')}`;
}

export function getNextCarouselIndex(currentIndex, delta, totalItems) {
  if (totalItems <= 0) {
    return 0;
  }
  return (((currentIndex + delta) % totalItems) + totalItems) % totalItems;
}

export function loadSavedBookings() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistBookings(records) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
