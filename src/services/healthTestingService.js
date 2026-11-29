import { apiRequest } from '../api/api';
import { HEALTH_CATEGORIES, HEALTH_TESTS } from '../data/healthTestingData';

const PENDING_BOOKING_KEY = 'longevita_pending_test_booking';

/**
 * Future-ready service layer for the Health Test Explorer.
 * Falls back cleanly to separated illustrative catalog data when NestJS endpoints are not configured.
 */
export const healthTestingService = {
  async fetchCatalog() {
    if (import.meta.env.VITE_API_BASE_URL) {
      try {
        const response = await apiRequest('/health-tests/catalog');
        const payload = response.data || response;
        if (Array.isArray(payload?.categories) && Array.isArray(payload?.tests)) {
          return payload;
        }
      } catch {
        // Fallback to local illustrative catalog until backend endpoint is deployed
      }
    }

    return {
      categories: HEALTH_CATEGORIES,
      tests: HEALTH_TESTS,
      source: 'illustrative-local',
    };
  },

  savePendingBookingDraft(draft) {
    try {
      sessionStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota issues
    }
  },

  getPendingBookingDraft() {
    try {
      const raw = sessionStorage.getItem(PENDING_BOOKING_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  clearPendingBookingDraft() {
    try {
      sessionStorage.removeItem(PENDING_BOOKING_KEY);
    } catch {
      // Ignore
    }
  },

  async submitBookingRequest(bookingPayload) {
    if (import.meta.env.VITE_API_BASE_URL && sessionStorage.getItem('accessToken')) {
      try {
        const response = await apiRequest('/health-tests/bookings', {
          method: 'POST',
          body: JSON.stringify(bookingPayload),
        });
        return { syncedWithBackend: true, data: response.data || response };
      } catch {
        // Gracefully degrade to local session/context booking
      }
    }

    return { syncedWithBackend: false, data: bookingPayload };
  },
};
