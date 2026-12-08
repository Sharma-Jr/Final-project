import {
  CLIENT_REVIEWS,
  GALLERY_ITEMS,
  SALON_INFO,
  SERVICE_CATEGORIES,
  SERVICE_OFFERINGS,
  SIGNATURE_PACKAGES,
  STUDIO_CHAPTERS,
  TIME_SLOTS,
} from './data.js';
import {
  calculateOfferDiscount,
  createBookingRecord,
  formatInr,
  getNextCarouselIndex,
  loadSavedBookings,
  persistBookings,
  validateBookingInput,
} from './booking.js';

const GALLERY_FILTER_CATEGORIES = [
  'All',
  'Bridal',
  'Hair',
  'Skin & Spa',
  'Nails',
  'Studio',
];

const NAV_SECTION_IDS = [
  'home',
  'about',
  'services',
  'gallery',
  'reviews',
  'contact',
];

const state = {
  activeSection: 'home',
  mobileMenuOpen: false,
  reviewStartIndex: 0,
  savedBookings: loadSavedBookings(),
  bookingTab: 'form',
  confirmedBooking: null,
  selectedServiceCategory: 'all',
  selectedGalleryCategory: 'All',
  selectedGalleryIndex: 0,
  tourChapterIndex: 0,
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSvgIcon(name, size = 16, extraClass = '') {
  const cls = extraClass ? ` class="${escapeHtml(extraClass)}"` : '';
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls}`;

  switch (name) {
    case 'scissors':
      return `<svg ${common}><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>`;
    case 'sparkles':
      return `<svg ${common}><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>`;
    case 'droplets':
      return `<svg ${common}><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`;
    case 'gem':
      return `<svg ${common}><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>`;
    case 'crown':
      return `<svg ${common}><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>`;
    case 'flower':
      return `<svg ${common}><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15"/><circle cx="12" cy="12" r="3"/></svg>`;
    case 'star':
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#f5b324" stroke="#f5b324" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    case 'clock':
      return `<svg ${common}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    case 'check':
      return `<svg ${common}><path d="M20 6 9 17l-5-5"/></svg>`;
    case 'trash':
      return `<svg ${common}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;
    default:
      return '';
  }
}

function getCategoryIconName(categoryId) {
  switch (categoryId) {
    case 'hair':
      return 'scissors';
    case 'makeup':
      return 'sparkles';
    case 'facials':
      return 'droplets';
    case 'nails':
      return 'gem';
    case 'bridal':
      return 'crown';
    default:
      return 'flower';
  }
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getServiceById(serviceId) {
  return (
    SERVICE_OFFERINGS.find((item) => item.id === serviceId) ||
    SERVICE_OFFERINGS[0]
  );
}

// DOM Elements
const siteHeader = document.getElementById('site-header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuIconOpen = document.getElementById('mobile-icon-open');
const mobileMenuIconClose = document.getElementById('mobile-icon-close');
const mobileDrawer = document.getElementById('mobile-drawer');
const navLinks = Array.from(document.querySelectorAll('[data-nav-target]'));

const servicesGridEl = document.getElementById('services-grid');
const galleryGridEl = document.getElementById('gallery-grid');
const reviewsGridEl = document.getElementById('reviews-grid');
const reviewsPrevBtn = document.getElementById('reviews-prev-btn');
const reviewsNextBtn = document.getElementById('reviews-next-btn');

// Modal Backdrops
const bookingModalEl = document.getElementById('booking-modal');
const serviceMenuModalEl = document.getElementById('service-menu-modal');
const galleryModalEl = document.getElementById('gallery-modal');
const tourModalEl = document.getElementById('tour-modal');

// Booking Modal Controls
const bookingTabFormBtn = document.getElementById('booking-tab-form');
const bookingTabSavedBtn = document.getElementById('booking-tab-saved');
const bookingFormViewEl = document.getElementById('booking-form-view');
const bookingSavedViewEl = document.getElementById('booking-saved-view');
const bookingConfirmViewEl = document.getElementById('booking-confirm-view');
const bookingFormTabsEl = document.getElementById('booking-modal-tabs');
const bookingFormEl = document.getElementById('booking-form');
const inputNameEl = document.getElementById('booking-client-name');
const inputPhoneEl = document.getElementById('booking-phone');
const inputServiceEl = document.getElementById('booking-service');
const inputDateEl = document.getElementById('booking-date');
const inputSlotEl = document.getElementById('booking-slot');
const inputPromoEl = document.getElementById('booking-promo');
const inputNotesEl = document.getElementById('booking-notes');
const applyFirst20Btn = document.getElementById('apply-first20-btn');
const priceDurationEl = document.getElementById('booking-price-duration');
const pricePromoTagEl = document.getElementById('booking-price-promo-tag');
const priceOriginalEl = document.getElementById('booking-price-original');
const priceFinalEl = document.getElementById('booking-price-final');

const errNameEl = document.getElementById('err-client-name');
const errPhoneEl = document.getElementById('err-phone');
const errServiceEl = document.getElementById('err-service');
const errDateEl = document.getElementById('err-date');
const errSlotEl = document.getElementById('err-slot');

// Confirmation Controls
const confirmRefEl = document.getElementById('confirm-ref');
const confirmClientEl = document.getElementById('confirm-client');
const confirmServiceEl = document.getElementById('confirm-service');
const confirmSlotEl = document.getElementById('confirm-slot');
const confirmTotalEl = document.getElementById('confirm-total');
const confirmWhatsappEl = document.getElementById('confirm-whatsapp-link');
const confirmBookAnotherBtn = document.getElementById('confirm-book-another');
const confirmDoneBtn = document.getElementById('confirm-done');

// Service Menu Controls
const serviceFilterBarEl = document.getElementById('service-filter-bar');
const serviceMenuContentEl = document.getElementById('service-menu-content');

// Gallery Modal Controls
const galleryFilterBarEl = document.getElementById('gallery-filter-bar');
const galleryLightboxImgEl = document.getElementById('gallery-lightbox-img');
const galleryLightboxTitleEl = document.getElementById('gallery-lightbox-title');
const galleryLightboxMetaEl = document.getElementById('gallery-lightbox-meta');
const galleryPrevBtn = document.getElementById('gallery-prev-btn');
const galleryNextBtn = document.getElementById('gallery-next-btn');
const galleryBookLookBtn = document.getElementById('gallery-book-look-btn');

// Tour Modal Controls
const tourStageImgEl = document.getElementById('tour-stage-img');
const tourStageTitleEl = document.getElementById('tour-stage-title');
const tourStageDescEl = document.getElementById('tour-stage-desc');
const tourChaptersEl = document.getElementById('tour-chapters');
const tourBookBtn = document.getElementById('tour-book-btn');

function updateBodyModalLock() {
  const anyOpen = [
    bookingModalEl,
    serviceMenuModalEl,
    galleryModalEl,
    tourModalEl,
  ].some((el) => el && !el.classList.contains('hidden'));
  document.body.classList.toggle('modal-open', anyOpen);
}

function closeAllModals() {
  [bookingModalEl, serviceMenuModalEl, galleryModalEl, tourModalEl].forEach(
    (el) => {
      if (el) {
        el.classList.add('hidden');
      }
    }
  );
  updateBodyModalLock();
}

function setMobileMenu(open) {
  state.mobileMenuOpen = open;
  if (mobileDrawer) {
    mobileDrawer.classList.toggle('hidden', !open);
  }
  if (mobileMenuBtn) {
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenuBtn.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
  }
  if (mobileMenuIconOpen && mobileMenuIconClose) {
    mobileMenuIconOpen.classList.toggle('hidden', open);
    mobileMenuIconClose.classList.toggle('hidden', !open);
  }
}

function setActiveNav(sectionId) {
  state.activeSection = sectionId;
  navLinks.forEach((link) => {
    const target = link.getAttribute('data-nav-target');
    link.classList.toggle('is-active', target === sectionId);
  });
}

function updateScrollState() {
  if (siteHeader) {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  let current = 'home';
  for (const id of NAV_SECTION_IDS) {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 160) {
        current = id;
      }
    }
  }
  setActiveNav(current);
}

// Render Services Grid
function renderServicesGrid() {
  if (!servicesGridEl) return;
  servicesGridEl.innerHTML = SERVICE_CATEGORIES.map((category) => {
    const iconName = getCategoryIconName(category.id);
    const imgClass = category.imageClassName
      ? `service-card__img ${escapeHtml(category.imageClassName)}`
      : 'service-card__img';
    return `
      <button
        type="button"
        class="service-card"
        data-service-cat="${escapeHtml(category.id)}"
        aria-label="${escapeHtml(category.title)}: ${escapeHtml(category.shortDesc)}"
      >
        <div class="service-card__media">
          <img
            src="${escapeHtml(category.image)}"
            alt="${escapeHtml(category.imageAlt)}"
            class="${imgClass}"
            loading="lazy"
          />
        </div>
        <div class="service-card__body">
          <div class="service-card__icon-badge" aria-hidden="true">
            ${getSvgIcon(iconName, 20)}
          </div>
          <h3 class="service-card__title">${escapeHtml(category.title)}</h3>
          <p class="service-card__desc">${escapeHtml(category.shortDesc)}</p>
        </div>
      </button>
    `;
  }).join('');
}

// Render Gallery Strip
function renderGalleryGrid() {
  if (!galleryGridEl) return;
  galleryGridEl.innerHTML = GALLERY_ITEMS.map((item, idx) => {
    const posClass = item.objectPositionClass
      ? `gallery-tile__img ${escapeHtml(item.objectPositionClass)}`
      : 'gallery-tile__img';
    return `
      <button
        type="button"
        class="gallery-tile"
        data-gallery-index="${idx}"
        aria-label="Inspect ${escapeHtml(item.title)} in gallery"
      >
        <img
          src="${escapeHtml(item.image)}"
          alt="${escapeHtml(item.imageAlt)}"
          class="${posClass}"
          loading="lazy"
        />
        <div class="gallery-tile__overlay">
          <span class="gallery-tile__title">${escapeHtml(item.title)}</span>
        </div>
      </button>
    `;
  }).join('');
}

// Render Reviews Carousel
function renderReviews() {
  if (!reviewsGridEl) return;
  const visible = [];
  for (let offset = 0; offset < 3; offset++) {
    const idx = (state.reviewStartIndex + offset) % CLIENT_REVIEWS.length;
    visible.push(CLIENT_REVIEWS[idx]);
  }

  reviewsGridEl.innerHTML = visible
    .map((review) => {
      const stars = Array.from({ length: review.rating })
        .map(() => getSvgIcon('star', 14))
        .join('');
      return `
        <article class="review-card">
          <div class="review-card__avatar" aria-hidden="true">
            ${escapeHtml(review.initials)}
          </div>
          <div class="review-card__content">
            <div class="review-card__stars" aria-label="${review.rating} out of 5 stars">
              ${stars}
            </div>
            <p class="review-card__quote">${escapeHtml(review.quote)}</p>
            <p class="review-card__author">
              — ${escapeHtml(review.name)}
              <span class="review-card__tag"> · ${escapeHtml(review.serviceTag)}</span>
            </p>
          </div>
        </article>
      `;
    })
    .join('');
}

// Populate Booking Select Dropdowns
function populateBookingSelects() {
  if (inputServiceEl) {
    inputServiceEl.innerHTML = SERVICE_OFFERINGS.map(
      (item) =>
        `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} — ${escapeHtml(formatInr(item.priceInr))}</option>`
    ).join('');
  }

  if (inputSlotEl) {
    inputSlotEl.innerHTML = TIME_SLOTS.map(
      (slot) =>
        `<option value="${escapeHtml(slot)}">${escapeHtml(slot)}</option>`
    ).join('');
  }

  if (inputDateEl && !inputDateEl.value) {
    const today = getTodayIso();
    inputDateEl.min = today;
    inputDateEl.value = today;
  }
}

function updatePriceEstimate() {
  const service = getServiceById(inputServiceEl?.value);
  const pricing = calculateOfferDiscount(
    service.priceInr,
    inputPromoEl?.value || ''
  );

  if (priceDurationEl) {
    priceDurationEl.innerHTML = `${getSvgIcon('clock', 14)} <span>Duration: ${escapeHtml(service.duration)}</span>`;
  }

  if (pricePromoTagEl) {
    if (pricing.promoApplied) {
      pricePromoTagEl.textContent = `20% FIRST20 Applied (-${formatInr(pricing.discountAmount)})`;
      pricePromoTagEl.classList.remove('hidden');
    } else {
      pricePromoTagEl.classList.add('hidden');
    }
  }

  if (priceOriginalEl) {
    if (pricing.promoApplied) {
      priceOriginalEl.textContent = formatInr(pricing.originalPrice);
      priceOriginalEl.classList.remove('hidden');
    } else {
      priceOriginalEl.classList.add('hidden');
    }
  }

  if (priceFinalEl) {
    priceFinalEl.textContent = formatInr(pricing.finalPrice);
  }
}

function clearFormErrors() {
  [errNameEl, errPhoneEl, errServiceEl, errDateEl, errSlotEl].forEach((el) => {
    if (el) {
      el.textContent = '';
      el.classList.add('hidden');
    }
  });
}

function showFormErrors(errors) {
  const map = [
    ['clientName', errNameEl],
    ['phone', errPhoneEl],
    ['serviceId', errServiceEl],
    ['date', errDateEl],
    ['timeSlot', errSlotEl],
  ];
  map.forEach(([key, el]) => {
    if (!el) return;
    if (errors[key]) {
      el.textContent = errors[key];
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  });
}

function updateSavedCountBadge() {
  if (bookingTabSavedBtn) {
    bookingTabSavedBtn.textContent = `My Bookings (${state.savedBookings.length})`;
  }
}

function renderSavedBookings() {
  if (!bookingSavedViewEl) return;
  updateSavedCountBadge();

  if (state.savedBookings.length === 0) {
    bookingSavedViewEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
        </div>
        <p class="empty-state__title">No appointments saved yet</p>
        <p class="empty-state__desc">
          Reserve a slot and it will appear here for quick reference.
        </p>
      </div>
    `;
    return;
  }

  bookingSavedViewEl.innerHTML = `
    <div class="saved-list">
      ${state.savedBookings
        .map(
          (booking) => `
          <div class="saved-card">
            <div>
              <span class="saved-card__ref">${escapeHtml(booking.referenceCode)}</span>
              <h4 class="saved-card__service">${escapeHtml(booking.serviceName)}</h4>
              <p class="saved-card__meta">
                ${escapeHtml(booking.date)} · ${escapeHtml(booking.timeSlot)} · ${escapeHtml(booking.clientName)}
              </p>
              <p class="saved-card__meta">
                Total: <strong class="tabular-nums">${escapeHtml(formatInr(booking.finalPrice))}</strong>
                ${booking.promoCode ? ` (${escapeHtml(booking.promoCode)} applied)` : ''}
              </p>
            </div>
            <button
              type="button"
              class="saved-card__del"
              data-delete-booking="${escapeHtml(booking.id)}"
              aria-label="Remove booking ${escapeHtml(booking.referenceCode)}"
            >
              ${getSvgIcon('trash', 16)}
            </button>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderConfirmation(booking) {
  if (!booking) return;
  if (confirmRefEl) {
    confirmRefEl.textContent = `Reference ${booking.referenceCode}`;
  }
  if (confirmClientEl) {
    confirmClientEl.textContent = booking.clientName;
  }
  if (confirmServiceEl) {
    confirmServiceEl.textContent = booking.serviceName;
  }
  if (confirmSlotEl) {
    confirmSlotEl.textContent = `${booking.date} at ${booking.timeSlot}`;
  }
  if (confirmTotalEl) {
    confirmTotalEl.textContent = booking.promoCode
      ? `${formatInr(booking.finalPrice)} (${booking.promoCode})`
      : formatInr(booking.finalPrice);
  }
  if (confirmWhatsappEl) {
    const message = encodeURIComponent(
      `Hello Salonairee Varanasi, I would like to confirm appointment ${booking.referenceCode} for ${booking.serviceName} on ${booking.date} at ${booking.timeSlot} (${booking.clientName}, ${booking.phone}).`
    );
    confirmWhatsappEl.href = `https://wa.me/${SALON_INFO.whatsappDigits}?text=${message}`;
  }
}

function setBookingView(viewName) {
  const showConfirm = viewName === 'confirm';
  const showSaved = viewName === 'saved';

  if (bookingFormTabsEl) {
    bookingFormTabsEl.classList.toggle('hidden', showConfirm);
  }
  if (bookingConfirmViewEl) {
    bookingConfirmViewEl.classList.toggle('hidden', !showConfirm);
  }
  if (bookingFormViewEl) {
    bookingFormViewEl.classList.toggle('hidden', showConfirm || showSaved);
  }
  if (bookingSavedViewEl) {
    bookingSavedViewEl.classList.toggle('hidden', showConfirm || !showSaved);
  }

  if (bookingTabFormBtn) {
    bookingTabFormBtn.classList.toggle('is-active', !showSaved && !showConfirm);
  }
  if (bookingTabSavedBtn) {
    bookingTabSavedBtn.classList.toggle('is-active', showSaved && !showConfirm);
  }

  if (showSaved) {
    renderSavedBookings();
  }
}

function openBookingModal(options = {}) {
  closeAllModals();
  setMobileMenu(false);

  state.confirmedBooking = null;
  clearFormErrors();
  updateSavedCountBadge();

  if (inputServiceEl) {
    inputServiceEl.value = options.serviceId || inputServiceEl.value || SERVICE_OFFERINGS[0].id;
  }
  if (inputPromoEl && typeof options.promoCode === 'string') {
    inputPromoEl.value = options.promoCode;
  }
  if (inputDateEl) {
    const today = getTodayIso();
    inputDateEl.min = today;
    if (!inputDateEl.value || inputDateEl.value < today) {
      inputDateEl.value = today;
    }
  }

  updatePriceEstimate();
  setBookingView(options.tab === 'saved' ? 'saved' : 'form');

  if (bookingModalEl) {
    bookingModalEl.classList.remove('hidden');
  }
  updateBodyModalLock();
}

// Service Menu Modal
function renderServiceMenuModal() {
  if (!serviceFilterBarEl || !serviceMenuContentEl) return;

  const tabs = [
    { id: 'packages', label: 'Signature Packages' },
    { id: 'all', label: 'All Services' },
    ...SERVICE_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
  ];

  serviceFilterBarEl.innerHTML = tabs
    .map(
      (tab) => `
      <button
        type="button"
        class="filter-tab${state.selectedServiceCategory === tab.id ? ' is-active' : ''}"
        data-service-filter="${escapeHtml(tab.id)}"
      >
        ${escapeHtml(tab.label)}
      </button>
    `
    )
    .join('');

  if (state.selectedServiceCategory === 'packages') {
    serviceMenuContentEl.innerHTML = `
      <div class="packages-grid">
        ${SIGNATURE_PACKAGES.map(
          (pkg) => `
            <div class="package-card">
              <div>
                <span class="package-card__sub">${escapeHtml(pkg.subtitle)}</span>
                <h4 class="package-card__title">${escapeHtml(pkg.title)}</h4>
                <p class="package-card__price tabular-nums">${escapeHtml(formatInr(pkg.priceInr))}</p>
                <ul class="package-card__list">
                  ${pkg.includes
                    .map(
                      (inc) => `
                      <li class="package-card__item">
                        ${getSvgIcon('check', 14)}
                        <span>${escapeHtml(inc)}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
              </div>
              <button
                type="button"
                class="btn-pill-rose package-card__btn"
                data-book-service="${escapeHtml(pkg.serviceId)}"
              >
                Book Package
              </button>
            </div>
          `
        ).join('')}
      </div>
    `;
    return;
  }

  const list =
    state.selectedServiceCategory === 'all'
      ? SERVICE_OFFERINGS
      : SERVICE_OFFERINGS.filter(
          (item) => item.categoryId === state.selectedServiceCategory
        );

  serviceMenuContentEl.innerHTML = `
    <div class="menu-services-grid">
      ${list
        .map(
          (item) => `
          <div class="menu-service-item">
            <div>
              <h4 class="menu-service-item__name">${escapeHtml(item.name)}</h4>
              <p class="menu-service-item__desc">${escapeHtml(item.description)}</p>
              <div class="menu-service-item__meta">
                <span class="menu-service-item__dur">
                  ${getSvgIcon('clock', 12)}
                  ${escapeHtml(item.duration)}
                </span>
                <span>·</span>
                <span class="menu-service-item__price tabular-nums">
                  ${escapeHtml(formatInr(item.priceInr))}
                </span>
              </div>
            </div>
            <button
              type="button"
              class="btn-pill-rose menu-service-item__book"
              data-book-service="${escapeHtml(item.id)}"
            >
              Book
            </button>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function openServiceMenuModal(initialCategory = 'all') {
  closeAllModals();
  setMobileMenu(false);
  state.selectedServiceCategory = initialCategory;
  renderServiceMenuModal();
  if (serviceMenuModalEl) {
    serviceMenuModalEl.classList.remove('hidden');
  }
  updateBodyModalLock();
}

// Gallery Lightbox Modal
function getFilteredGalleryItems() {
  return state.selectedGalleryCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(
        (item) => item.category === state.selectedGalleryCategory
      );
}

function renderGalleryModal() {
  const filtered = getFilteredGalleryItems();
  const safeIndex =
    state.selectedGalleryIndex >= filtered.length ? 0 : state.selectedGalleryIndex;
  state.selectedGalleryIndex = safeIndex;
  const current = filtered[safeIndex] || GALLERY_ITEMS[0];

  if (galleryFilterBarEl) {
    galleryFilterBarEl.innerHTML = GALLERY_FILTER_CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="filter-tab${state.selectedGalleryCategory === cat ? ' is-active' : ''}"
          data-gallery-filter="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
    ).join('');
  }

  if (galleryLightboxImgEl && current) {
    galleryLightboxImgEl.src = current.image;
    galleryLightboxImgEl.alt = current.imageAlt;
    galleryLightboxImgEl.className = 'lightbox-stage__img';
    if (current.objectPositionClass === 'obj-hero-portrait') {
      galleryLightboxImgEl.classList.add('obj-hero-portrait');
    } else if (current.objectPositionClass === 'obj-top') {
      galleryLightboxImgEl.classList.add('obj-top');
    }
  }

  if (galleryLightboxTitleEl && current) {
    galleryLightboxTitleEl.textContent = current.title;
  }

  if (galleryLightboxMetaEl && current) {
    galleryLightboxMetaEl.textContent = `${current.category} · ${safeIndex + 1} of ${filtered.length}`;
  }
}

function openGalleryModal(index = 0) {
  closeAllModals();
  setMobileMenu(false);
  state.selectedGalleryCategory = 'All';
  state.selectedGalleryIndex = Math.max(0, Math.min(index, GALLERY_ITEMS.length - 1));
  renderGalleryModal();
  if (galleryModalEl) {
    galleryModalEl.classList.remove('hidden');
  }
  updateBodyModalLock();
}

// Studio Tour Modal
function renderTourModal() {
  const current = STUDIO_CHAPTERS[state.tourChapterIndex] || STUDIO_CHAPTERS[0];

  if (tourStageImgEl) {
    tourStageImgEl.src = current.image;
    tourStageImgEl.alt = current.title;
    tourStageImgEl.className = current.positionClass
      ? `tour-stage__img ${current.positionClass}`
      : 'tour-stage__img';
  }
  if (tourStageTitleEl) {
    tourStageTitleEl.textContent = current.title;
  }
  if (tourStageDescEl) {
    tourStageDescEl.textContent = current.description;
  }
  if (tourChaptersEl) {
    tourChaptersEl.innerHTML = STUDIO_CHAPTERS.map(
      (chapter, idx) => `
        <button
          type="button"
          class="tour-chapter-btn${idx === state.tourChapterIndex ? ' is-active' : ''}"
          data-tour-chapter="${idx}"
        >
          ${escapeHtml(chapter.title)}
        </button>
      `
    ).join('');
  }
}

function openTourModal() {
  closeAllModals();
  setMobileMenu(false);
  state.tourChapterIndex = 0;
  renderTourModal();
  if (tourModalEl) {
    tourModalEl.classList.remove('hidden');
  }
  updateBodyModalLock();
}

// Event Listeners
function wireEventListeners() {
  window.addEventListener('scroll', updateScrollState, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setMobileMenu(false);
    }
  });

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenu(!state.mobileMenuOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-nav-target');
      if (target) {
        setActiveNav(target);
      }
      setMobileMenu(false);
    });
  });

  // Delegated triggers across static & dynamic UI
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Close modal via close button or backdrop click
    const closeBtn = target.closest('[data-close-modal]');
    if (closeBtn) {
      closeAllModals();
      return;
    }

    if (
      target === bookingModalEl ||
      target === serviceMenuModalEl ||
      target === galleryModalEl ||
      target === tourModalEl
    ) {
      closeAllModals();
      return;
    }

    // Action triggers
    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'open-booking') {
        e.preventDefault();
        const promo = actionEl.getAttribute('data-promo') || '';
        const serviceId = actionEl.getAttribute('data-service-id') || undefined;
        openBookingModal({ promoCode: promo, serviceId });
        return;
      }
      if (action === 'open-packages') {
        e.preventDefault();
        openServiceMenuModal('packages');
        return;
      }
      if (action === 'open-tour') {
        e.preventDefault();
        openTourModal();
        return;
      }
    }

    // Service category card on landing page
    const serviceCard = target.closest('[data-service-cat]');
    if (serviceCard) {
      const categoryId = serviceCard.getAttribute('data-service-cat') || 'all';
      openServiceMenuModal(categoryId);
      return;
    }

    // Filter inside Service Menu Modal
    const serviceFilterBtn = target.closest('[data-service-filter]');
    if (serviceFilterBtn) {
      state.selectedServiceCategory =
        serviceFilterBtn.getAttribute('data-service-filter') || 'all';
      renderServiceMenuModal();
      return;
    }

    // Book from Service Menu Modal
    const bookServiceBtn = target.closest('[data-book-service]');
    if (bookServiceBtn) {
      const serviceId = bookServiceBtn.getAttribute('data-book-service');
      openBookingModal({ serviceId });
      return;
    }

    // Gallery tile or VIEW MORE
    const galleryTile = target.closest('[data-gallery-index]');
    if (galleryTile) {
      const idx = Number(galleryTile.getAttribute('data-gallery-index')) || 0;
      openGalleryModal(idx);
      return;
    }

    // Gallery filter tab
    const galleryFilterBtn = target.closest('[data-gallery-filter]');
    if (galleryFilterBtn) {
      state.selectedGalleryCategory =
        galleryFilterBtn.getAttribute('data-gallery-filter') || 'All';
      state.selectedGalleryIndex = 0;
      renderGalleryModal();
      return;
    }

    // Delete saved booking
    const deleteBookingBtn = target.closest('[data-delete-booking]');
    if (deleteBookingBtn) {
      const bookingId = deleteBookingBtn.getAttribute('data-delete-booking');
      state.savedBookings = state.savedBookings.filter(
        (b) => b.id !== bookingId
      );
      persistBookings(state.savedBookings);
      renderSavedBookings();
      return;
    }

    // Tour chapter switch
    const tourChapterBtn = target.closest('[data-tour-chapter]');
    if (tourChapterBtn) {
      state.tourChapterIndex =
        Number(tourChapterBtn.getAttribute('data-tour-chapter')) || 0;
      renderTourModal();
      return;
    }
  });

  // Reviews Carousel arrows
  if (reviewsPrevBtn) {
    reviewsPrevBtn.addEventListener('click', () => {
      state.reviewStartIndex = getNextCarouselIndex(
        state.reviewStartIndex,
        -1,
        CLIENT_REVIEWS.length
      );
      renderReviews();
    });
  }

  if (reviewsNextBtn) {
    reviewsNextBtn.addEventListener('click', () => {
      state.reviewStartIndex = getNextCarouselIndex(
        state.reviewStartIndex,
        1,
        CLIENT_REVIEWS.length
      );
      renderReviews();
    });
  }

  // Gallery Lightbox arrows & Book This Look
  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener('click', () => {
      const filtered = getFilteredGalleryItems();
      state.selectedGalleryIndex = getNextCarouselIndex(
        state.selectedGalleryIndex,
        -1,
        filtered.length
      );
      renderGalleryModal();
    });
  }

  if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', () => {
      const filtered = getFilteredGalleryItems();
      state.selectedGalleryIndex = getNextCarouselIndex(
        state.selectedGalleryIndex,
        1,
        filtered.length
      );
      renderGalleryModal();
    });
  }

  if (galleryBookLookBtn) {
    galleryBookLookBtn.addEventListener('click', () => {
      const filtered = getFilteredGalleryItems();
      const current = filtered[state.selectedGalleryIndex] || GALLERY_ITEMS[0];
      let targetServiceId = SERVICE_OFFERINGS[0].id;
      if (current.category === 'Bridal') targetServiceId = 'bridal-couture';
      else if (current.category === 'Hair') targetServiceId = 'hair-balayage';
      else if (current.category === 'Nails') targetServiceId = 'nails-extensions';
      else if (current.category === 'Skin & Spa') targetServiceId = 'facials-hydra';
      openBookingModal({ serviceId: targetServiceId });
    });
  }

  // Studio Tour Book button
  if (tourBookBtn) {
    tourBookBtn.addEventListener('click', () => {
      openBookingModal();
    });
  }

  // Booking Modal tabs, promo, price updates & submit
  if (bookingTabFormBtn) {
    bookingTabFormBtn.addEventListener('click', () => {
      setBookingView('form');
    });
  }

  if (bookingTabSavedBtn) {
    bookingTabSavedBtn.addEventListener('click', () => {
      setBookingView('saved');
    });
  }

  if (inputServiceEl) {
    inputServiceEl.addEventListener('change', updatePriceEstimate);
  }

  if (inputPromoEl) {
    inputPromoEl.addEventListener('input', updatePriceEstimate);
  }

  if (applyFirst20Btn && inputPromoEl) {
    applyFirst20Btn.addEventListener('click', () => {
      inputPromoEl.value = 'FIRST20';
      updatePriceEstimate();
    });
  }

  if (bookingFormEl) {
    bookingFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = {
        clientName: inputNameEl?.value || '',
        phone: inputPhoneEl?.value || '',
        serviceId: inputServiceEl?.value || '',
        date: inputDateEl?.value || '',
        timeSlot: inputSlotEl?.value || '',
        promoCode: inputPromoEl?.value || '',
        notes: inputNotesEl?.value || '',
      };

      const check = validateBookingInput(input, getTodayIso());
      if (!check.valid) {
        showFormErrors(check.errors);
        return;
      }

      clearFormErrors();
      const service = getServiceById(input.serviceId);
      const record = createBookingRecord(input, service);
      state.savedBookings = [record, ...state.savedBookings];
      persistBookings(state.savedBookings);
      updateSavedCountBadge();

      state.confirmedBooking = record;
      renderConfirmation(record);
      setBookingView('confirm');
    });
  }

  if (confirmBookAnotherBtn) {
    confirmBookAnotherBtn.addEventListener('click', () => {
      state.confirmedBooking = null;
      if (inputNotesEl) inputNotesEl.value = '';
      setBookingView('form');
    });
  }

  if (confirmDoneBtn) {
    confirmDoneBtn.addEventListener('click', () => {
      closeAllModals();
    });
  }
}

// Initialize Application
function init() {
  renderServicesGrid();
  renderGalleryGrid();
  renderReviews();
  populateBookingSelects();
  updatePriceEstimate();
  updateSavedCountBadge();
  wireEventListeners();
  updateScrollState();
}

init();
